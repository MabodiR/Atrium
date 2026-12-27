# M0 routes

| Client | Route | Behavior |
| --- | --- | --- |
| Web | `/` | Responsive landing, four space cards, Dating first/in development |
| Web | `/login` | Informational secure-sign-in entry shell, no data collection |
| Web | `/register` | Informational registration entry shell, no data collection |
| Native | `/` | Safe-area welcome and four independent space concepts |
| Native | `/(tabs)/connect` | Navigation preview only |
| Native | `/(tabs)/explore` | Navigation preview only |
| Native | `/(tabs)/inbox` | Navigation preview only |
| Native | `/(tabs)/profile` | Navigation preview only |
| API | `/api/v1/health` | Process liveness |
| API | `/api/v1/spaces` | Database-backed public catalog |
| Admin | `/admin` | Requires authentication; member panel access always denied |

Reference screen inventory remains in Atrium_v3_1/UI_Prototype/screen_inventory.json. No preview route is represented as authenticated or functional member data.
