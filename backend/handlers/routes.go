package handlers

import (
	"net/http"
	"strings"
)

// RegisterRoutes registers all API routes
// This function will be updated as new handlers are generated
func RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("/api/auth/register", RegisterHandler)
	mux.HandleFunc("/api/auth/login", LoginHandler)
	mux.HandleFunc("/api/auth/logout", LogoutHandler)
	mux.HandleFunc("/api/projects", func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {
		case http.MethodGet:
			GetProjectsHandler(w, r)
		case http.MethodPost:
			CreateProjectHandler(w, r)
		default:
			utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		}
	})
	mux.HandleFunc("/api/projects/", func(w http.ResponseWriter, r *http.Request) {
		path := r.URL.Path
		if strings.HasSuffix(path, "/files") {
			GetProjectFilesHandler(w, r)
		} else if r.Method == http.MethodGet {
			GetProjectByIDHandler(w, r)
		} else {
			utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		}
	})
	mux.HandleFunc("/api/designs/upload", UploadDesignHandler)
	mux.HandleFunc("/api/code/generate", GenerateCodeHandler)
	mux.HandleFunc("/api/code/preview", PreviewCodeHandler)
}
