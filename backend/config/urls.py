from django.contrib import admin
from django.urls import include, path


urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/auth/", include("accounts.urls")),
    path("api/profile/", include("profiles.urls")),
    path("api/", include("activities.urls")),
    path("api/", include("chat.urls")),
    path("api/", include("reports.urls")),
]
