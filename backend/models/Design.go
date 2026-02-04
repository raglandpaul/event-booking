package models

import (
	"gorm.io/gorm"
)

type Design struct {
	gorm.Model
	Name        string `gorm:"type:varchar(255);not null" json:"name"`
	Type        string `gorm:"type:varchar(50);not null" json:"type"`
	Size        int64  `gorm:"not null" json:"size"`
	Path        string `gorm:"type:varchar(500);not null" json:"path"`
	ProjectID   uint   `gorm:"index" json:"project_id"`
	Project     Project `gorm:"foreignKey:ProjectID" json:"project,omitempty"`
}

func (Design) TableName() string {
	return "designs"
}
