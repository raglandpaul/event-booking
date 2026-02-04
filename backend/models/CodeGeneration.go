package models

import (
	"gorm.io/gorm"
)

type CodeGeneration struct {
	gorm.Model
	InputType    string `gorm:"type:varchar(50);not null" json:"input_type"`
	InputData    string `gorm:"type:text;not null" json:"input_data"`
	OutputCode   string `gorm:"type:text" json:"output_code"`
	Framework    string `gorm:"type:varchar(50)" json:"framework"`
	Language     string `gorm:"type:varchar(50)" json:"language"`
	Status       string `gorm:"type:varchar(20);default:pending" json:"status"`
	UserID       uint   `gorm:"index" json:"user_id"`
	User         User   `gorm:"foreignKey:UserID" json:"user,omitempty"`
}

func (CodeGeneration) TableName() string {
	return "code_generations"
}
