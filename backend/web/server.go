package web

import (
	"context"
	"log"
	"net/http"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"
	"project/config"
	"project/db"
	"project/handlers"
	"project/middleware"
)

func StartServer() {
	cfg := config.Load()
	
	db.InitDB()
	
	server := createServer(cfg)
	
	runServer(server)
}

func createServer(cfg *config.Config) *http.Server {
	mux := http.NewServeMux()
	
	mux.HandleFunc("/api/health", handlers.HealthCheck)
	
	handlers.RegisterRoutes(mux)
	
	mux.HandleFunc("/", spaHandler)
	
	return &http.Server{
		Addr:         ":" + cfg.Port,
		Handler:      middleware.Chain(mux),
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}
}

func spaHandler(w http.ResponseWriter, r *http.Request) {
	if strings.HasPrefix(r.URL.Path, "/api/") {
		http.NotFound(w, r)
		return
	}
	
	path := strings.TrimPrefix(r.URL.Path, "/")
	if path == "" {
		path = "index.html"
	}
	
	if _, err := os.Stat("dist/" + path); err == nil {
		http.ServeFile(w, r, "dist/"+path)
		return
	}
	
	http.ServeFile(w, r, "dist/index.html")
}

func runServer(server *http.Server) {
	done := make(chan bool, 1)
	quit := make(chan os.Signal, 1)
	
	signal.Notify(quit, os.Interrupt, syscall.SIGTERM)
	
	go func() {
		<-quit
		log.Println("Server is shutting down...")
		
		ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
		defer cancel()
		
		if err := server.Shutdown(ctx); err != nil {
			log.Fatalf("Could not gracefully shutdown the server: %v\n", err)
		}
		close(done)
	}()
	
	log.Printf("Server is ready to handle requests at %s\n", server.Addr)
	if err := server.ListenAndServe(); err != nil && err != http.ErrServerClosed {
		log.Fatalf("Could not listen on %s: %v\n", server.Addr, err)
	}
	
	<-done
	log.Println("Server stopped")
}
