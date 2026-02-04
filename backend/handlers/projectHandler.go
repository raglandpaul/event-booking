package handlers

import (
	"encoding/json"
	"net/http"
	"project/db"
	"project/models"
	"project/utils"
	"project/views"
	"strconv"
	"strings"
)

func GetProjectByIDHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	idStr := strings.TrimPrefix(r.URL.Path, "/api/projects/")
	id, err := strconv.ParseUint(idStr, 10, 32)
	if err != nil {
		utils.SendError(w, "Invalid project ID", http.StatusBadRequest)
		return
	}

	var project models.Project
	if err := db.DB.Preload("User").First(&project, id).Error; err != nil {
		utils.SendError(w, "Project not found", http.StatusNotFound)
		return
	}

	response := views.ProjectDetailResponse{
		ID:          project.ID,
		Name:        project.Name,
		Description: project.Description,
		UserID:      project.UserID,
		User: views.UserResponse{
			ID:    project.User.ID,
			Name:  project.User.Name,
			Email: project.User.Email,
		},
		CreatedAt: project.CreatedAt.Format("2006-01-02 15:04:05"),
		UpdatedAt: project.UpdatedAt.Format("2006-01-02 15:04:05"),
	}

	utils.SendSuccess(w, response)
}
