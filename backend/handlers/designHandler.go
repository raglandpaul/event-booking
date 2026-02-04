package handlers

import (
	"encoding/json"
	"net/http"
	"project/db"
	"project/models"
	"project/utils"
	"project/views"
)

func UploadDesignHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req views.UploadDesignRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if req.Name == "" || req.Type == "" || req.Path == "" {
		utils.SendError(w, "Name, type, and path are required", http.StatusBadRequest)
		return
	}

	if req.Size < 0 {
		utils.SendError(w, "Invalid file size", http.StatusBadRequest)
		return
	}

	design := models.Design{
		Name:      req.Name,
		Type:      req.Type,
		Size:      req.Size,
		Path:      req.Path,
		ProjectID: req.ProjectID,
	}

	if err := db.DB.Create(&design).Error; err != nil {
		utils.SendError(w, "Failed to save design", http.StatusInternalServerError)
		return
	}

	response := views.UploadDesignResponse{
		ID:        design.ID,
		Name:      design.Name,
		Type:      design.Type,
		Size:      design.Size,
		Path:      design.Path,
		ProjectID: design.ProjectID,
		CreatedAt: design.CreatedAt.Format("2006-01-02 15:04:05"),
	}

	utils.SendSuccess(w, response)
}
