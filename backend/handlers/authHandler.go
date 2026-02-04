package handlers

import (
	"encoding/json"
	"net/http"
	"project/utils"
	"project/views"
)

func LogoutHandler(w http.ResponseWriter, r *http.Request) {
	var req views.LogoutRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if req.Token == "" {
		utils.SendError(w, "Token is required", http.StatusBadRequest)
		return
	}

	utils.SendSuccessWithMessage(w, "Logged out successfully")
}
