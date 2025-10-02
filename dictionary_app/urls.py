# urls.py
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home_view, name='home'),
    path('search/', views.search_view, name='search'),
    path('history/', views.history_view, name='history'),
    path('progress/', views.progress_tracker_view, name='progress'),
    path('settings/', views.settings_view, name='settings'),
    path('word-game/', views.word_game_view, name='word_game'),
    path("apply-speech-settings/", views.apply_speech_settings, name="apply_speech_settings"),
    path("toggle-theme/", views.toggle_theme, name="toggle_theme"),
    path("export-history/", views.export_history, name="export_history"),
    path('delete_history/<int:id>/', views.delete_history, name='delete_history'),
    path('draw/', views.draw_view, name='draw'),

]