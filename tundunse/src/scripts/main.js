// Основной скрипт Tundunse
document.addEventListener('DOMContentLoaded', () => {
    console.log('Tundunse - Каталог файлов загружен');

    // Плавная прокрутка к якорям
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Поиск файлов
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-box .btn-primary');
    
    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                console.log(`Поиск файлов: ${query}`);
                alert(`Поиск по запросу: "${query}"\n(Функциональность будет реализована в бэкенде)`);
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }

    // Загрузка файлов
    const fileInput = document.getElementById('fileInput');
    const uploadBtn = document.querySelector('.upload-area .btn-primary');
    
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                const fileName = e.target.files[0].name;
                console.log(`Выбран файл: ${fileName}`);
                alert(`Файл "${fileName}" готов к загрузке\n(Функциональность будет реализована в бэкенде)`);
            }
        });
    }

    // Кнопки скачивания
    const downloadButtons = document.querySelectorAll('.btn-download');
    downloadButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const fileItem = btn.closest('.file-item');
            const fileName = fileItem.querySelector('h4').textContent;
            console.log(`Скачивание: ${fileName}`);
            alert(`Начинается скачивание: ${fileName}\n(Функциональность будет реализована в бэкенде)`);
        });
    });

    console.log('Интерактивность Tundunse активирована');
});
