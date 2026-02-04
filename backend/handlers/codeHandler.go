package handlers

import (
	"encoding/json"
	"net/http"
	"strconv"
	"project/db"
	"project/models"
	"project/utils"
	"project/views"
)

func GenerateCodeHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req views.GenerateCodeRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		utils.SendError(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	if req.InputType == "" || req.InputData == "" {
		utils.SendError(w, "Input type and data are required", http.StatusBadRequest)
		return
	}

	if req.UserID == 0 {
		utils.SendError(w, "User ID is required", http.StatusBadRequest)
		return
	}

	if req.Framework == "" {
		req.Framework = "react"
	}
	if req.Language == "" {
		req.Language = "javascript"
	}

	codeGen := models.CodeGeneration{
		InputType:  req.InputType,
		InputData:  req.InputData,
		Framework:  req.Framework,
		Language:   req.Language,
		Status:     "processing",
		UserID:     req.UserID,
	}

	if err := db.DB.Create(&codeGen).Error; err != nil {
		utils.SendError(w, "Failed to create code generation request", http.StatusInternalServerError)
		return
	}

	codeGen.OutputCode = "// Generated code placeholder\nfunction Component() {\n  return <div>Hello World</div>;\n}"
	codeGen.Status = "completed"

	if err := db.DB.Save(&codeGen).Error; err != nil {
		utils.SendError(w, "Failed to update code generation", http.StatusInternalServerError)
		return
	}

	response := views.GenerateCodeResponse{
		ID:         codeGen.ID,
		InputType:  codeGen.InputType,
		InputData:  codeGen.InputData,
		OutputCode: codeGen.OutputCode,
		Framework:  codeGen.Framework,
		Language:   codeGen.Language,
		Status:     codeGen.Status,
		UserID:     codeGen.UserID,
		CreatedAt:  codeGen.CreatedAt.Format("2006-01-02 15:04:05"),
	}

	utils.SendSuccess(w, response)
}

func PreviewCodeHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		utils.SendError(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	generationIDStr := r.URL.Query().Get("id")
	if generationIDStr == "" {
		utils.SendError(w, "Generation ID is required", http.StatusBadRequest)
		return
	}

	var generationID uint
	if id, err := strconv.ParseUint(generationIDStr, 10, 32); err != nil {
		utils.SendError(w, "Invalid generation ID", http.StatusBadRequest)
		return
	} else {
		generationID = uint(id)
	}

	var codeGen models.CodeGeneration
	if err := db.DB.First(&codeGen, generationID).Error; err != nil {
		utils.SendError(w, "Code generation not found", http.StatusNotFound)
		return
	}

	response := views.PreviewCodeResponse{
		ID:         codeGen.ID,
		InputType:  codeGen.InputType,
		InputData:  codeGen.InputData,
		OutputCode: codeGen.OutputCode,
		Framework:  codeGen.Framework,
		Language:   codeGen.Language,
		Status:     codeGen.Status,
		CreatedAt:  codeGen.CreatedAt.Format("2006-01-02 15:04:05"),
	}

	utils.SendSuccess(w, response)
}
