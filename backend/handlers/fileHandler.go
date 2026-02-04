package handlers

import (
	"net/http"
	"project/db"
	"project/models"
	"project/utils"
	"project/views"
	"strconv"
	"strings"
)

func GetProjectFilesHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	pathParts := strings.Split(strings.Trim(r.URL.Path, "/"), "/")
	if len(pathParts) < 3 {
		utils.SendError(w, "Invalid project ID", http.StatusBadRequest)
		return
	}

	projectIDStr := pathParts[2]
	projectID, err := strconv.ParseUint(projectIDStr, 10, 32)
	if err != nil {
		utils.SendError(w, "Invalid project ID", http.StatusBadRequest)
		return
	}

	var project models.Project
	if err := db.DB.First(&project, projectID).Error; err != nil {
		utils.SendError(w, "Project not found", http.StatusNotFound)
		return
	}

	var files []models.File
	if err := db.DB.Where("project_id = ?", projectID).Find(&files).Error; err != nil {
		utils.SendError(w, "Failed to fetch files", http.StatusInternalServerError)
		return
	}

	var response []views.FileResponse
	for _, file := range files {
		response = append(response, views.FileResponse{
			ID:        file.ID,
			Name:      file.Name,
			Type:      file.Type,
			Size:      file.Size,
			Path:      file.Path,
			ProjectID: file.ProjectID,
			CreatedAt: file.CreatedAt.Format("2006-01-02 15:04:05"),
			UpdatedAt: file.UpdatedAt.Format("2006-01-02 15:04:05"),
		})
	}

	utils.SendSuccess(w, response)
}
