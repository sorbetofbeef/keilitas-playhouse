// Package media
package media

func (i *ImageDetail) GetDetails() *Details {
	details := Details{
		Filename:   i.details.GetFilename(),
		IsPortrait: i.details.GetIsPortrait(),
		Varients:   make(map[string]*Varients, len(i.details.GetVarients())),
	}

	for size, varient := range i.details.GetVarients() {
		details.Varients[size] = &Varients{
			Path: varient.Path,
			Alt:  varient.Alt,
			Res:  [2]int32{varient.Res.X, varient.Res.Y},
		}
	}
	return &details
}

func (v *VideoDetail) GetDetails() *Details {
	details := Details{
		Filename:   v.details.GetFilename(),
		IsPortrait: v.details.GetIsPortrait(),
		Varients:   make(map[string]*Varients, len(v.details.GetVarients())),
	}

	for size, varient := range v.details.GetVarients() {
		details.Varients[size] = &Varients{
			Path: varient.Path,
			Alt:  varient.Alt,
			Res:  [2]int32{varient.Res.X, varient.Res.Y},
		}
	}
	return &details
}

func (a *AvatarDetail) GetDetails() *Details {
	details := Details{
		Filename:   a.details.GetFilename(),
		IsPortrait: a.details.GetIsPortrait(),
		Varients:   make(map[string]*Varients, len(a.details.GetConfig())),
	}

	for size, varient := range a.details.GetConfig() {
		details.Varients[size] = &Varients{
			Path: varient.Path,
			Alt:  varient.Alt,
			Res:  [2]int32{varient.Res.X, varient.Res.Y},
		}
	}
	return &details
}

type MediaDetails[T ImageDetail | VideoDetail] interface {
	GetDetails() *Details
}

func ParseDetails[T ImageDetail | VideoDetail](detail MediaDetails[T]) *Details {
	return detail.GetDetails()
}
