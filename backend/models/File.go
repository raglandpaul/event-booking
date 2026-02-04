package models

import (
	"gorm.io/gorm"
)

type File struct {
	gorm.Model
	Name        string `gorm:"type:varchar(255);not null" json:"name"`
	Type        string `gorm:"type:varchar(50);not null" json:"type"`
	Size        int64  `gorm:"not null" json:"size"`
	Path        string `gorm:"type:varchar(500);not null" json:"path"`
	ProjectID   uint   `gorm:"not null;index" json:"project_id"`
	Project     Project `gorm:"foreignKey:ProjectID" json:"project,omitempty"`
}

func (File) TableName() string {
	return "files"
}
