document.addEventListener('DOMContentLoaded', function() {
    const wordInput = document.getElementById('word-input');
    const searchForm = wordInput.form;

    if (wordInput && searchForm) {
        searchForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            const word = wordInput.value.trim();
            if (!word) {
                this.submit();
                return;
            }

            try {
                const response = await fetch(`https://api.datamuse.com/sug?s=${word}&max=1`);
                const data = await response.json();
                
                if (data.length > 0 && data[0].word.toLowerCase() !== word.toLowerCase()) {
                    const correctedWord = data[0].word;
                    const didYouMean = confirm(`Did you mean: ${correctedWord}?`);
                    if (didYouMean) {
                        wordInput.value = correctedWord;
                    }
                }
            } catch (error) {
                console.error("Error during spell check:", error);
            }
            this.submit();
        });
    }
});