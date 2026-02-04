package middleware

import "net/http"

func Chain(handler http.Handler) http.Handler {
	return ErrorHandlingMiddleware(
		CORSMiddleware(
			LoggingMiddleware(handler),
		),
	)
}
