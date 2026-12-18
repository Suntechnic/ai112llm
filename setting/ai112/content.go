package ai112

import _ "embed"

//go:embed about.html
var About string

//go:embed privacy_policy.md
var PrivacyPolicy string

//go:embed user_agreement.md
var UserAgreement string
