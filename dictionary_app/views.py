# views.py
from django.shortcuts import get_object_or_404, render ,redirect
from .models import History
import requests
from django.http import JsonResponse, HttpResponse
import json


UNSPLASH_ACCESS_KEY = "pBeMTVpkhh1H5OENEVCd5pAsDRSnpe376o26Zuau2U0"

def home_view(request):
    return render(request, 'dictionary_app/home.html')

def search_view(request):
    word = ""
    definition = ""
    image_url = None

    if request.method == "POST":
        word = request.POST.get('word', '').strip()
        if word:
            # Fetch definition from API
            try:
                response = requests.get(f"https://api.dictionaryapi.dev/api/v2/entries/en/{word}")
                if response.status_code == 200:
                    data = response.json()
                    if data:
                        meanings = data[0]['meanings']
                        definitions_list = [f"• {meaning['partOfSpeech'].capitalize()}: {meaning['definitions'][0]['definition']}" for meaning in meanings]
                        definition = '\n\n'.join(definitions_list)
                    else:
                        definition = "No definition found."
                else:
                    definition = "Error fetching definition."
            except Exception as e:
                definition = f"Error: {str(e)}"
            
            # Fetch image from Unsplash API
            try:
                img_url = f"https://api.unsplash.com/search/photos?query={word}&per_page=1&client_id={UNSPLASH_ACCESS_KEY}"
                img_response = requests.get(img_url)
                if img_response.status_code == 200:
                    results = img_response.json().get('results')
                    if results:
                        image_url = results[0]['urls']['small']
            except Exception as e:
                print(f"Error fetching image: {e}")

            # Save to history
            if definition and "Error" not in definition:
                History.objects.create(word=word, definition=definition)

    context = {
        'word': word,
        'definition': definition,
        'image_url': image_url
    }
    return render(request, 'dictionary_app/search.html', context)

def history_view(request):
    history_list = History.objects.order_by('-date')
    context = {'history_list': history_list}
    return render(request, 'dictionary_app/history.html', context)

def progress_tracker_view(request):
    import random

    WORDS = ["benevolent", "catalyst", "ephemeral", "gregarious", "lucid", "quintessential"]
    TASKS = [
        "Learn 3 new words today",
        "Practice pronunciation",
        "Take a spelling quiz"
    ]

    context = {
            "word_of_the_day": random.choice(WORDS),
            "tasks": TASKS
        }
    return render(request, "dictionary_app/progress_tracker.html", context)

def settings_view(request):
    return render(request, 'dictionary_app/settings.html')

def word_game_view(request):
    return render(request, 'dictionary_app/word_game.html')

def apply_speech_settings(request):
    if request.method == "POST":
        speech_rate = request.POST.get("speech_rate", 150)
        request.session["speech_rate"] = speech_rate  # Save in session
        return redirect("settings")
    return redirect("settings")

def toggle_theme(request):
    if request.method == "POST":
        dark_mode = request.POST.get("dark_mode") == "on"
        request.session["dark_mode"] = dark_mode
        return redirect("settings")
    return redirect("settings")

def export_history(request):
    history = list(History.objects.values("word", "definition", "date"))
    response = HttpResponse(
        json.dumps(history, default=str), 
        content_type="application/json"
    )
    response['Content-Disposition'] = 'attachment; filename=history.json'
    return response


def delete_history(request, id):
    if request.method == "POST":
        history_item = get_object_or_404(History, id=id)
        history_item.delete()
    return redirect('history')

def draw_view(request):
    return render(request, 'dictionary_app/draw.html')
