document.addEventListener('DOMContentLoaded', function() {
    function changeTheme(preferredTheme)
    {
        let body = document.querySelector('.body').classList;
        let elements = document.querySelectorAll('.elements');
        let button = document.querySelector('.button').classList;
        let tables = document.querySelectorAll('.table-change');
        let bsButtons = document.querySelectorAll('.bs-button');
        let cards = document.querySelectorAll('.card');
        let accordion = document.querySelectorAll('.accordion');
        let noBg = document.querySelectorAll('.no-bg');

        if (preferredTheme == 'light')
        {
            body.toggle('light-theme', true);
            elements.forEach(element => {
                element.classList.toggle('light-theme', true);
            });
            button.toggle('light-theme', true);
            tables.forEach(table => {
                table.classList.toggle('table-dark', false);
                table.classList.toggle('table-secondary', true);
                table.classList.toggle('border-secondary', false);
                table.classList.toggle('border-dark', true);
            });
            bsButtons.forEach(bsButton => {
                bsButton.classList.toggle('light-theme', true);
            });
            cards.forEach(card => {
                card.classList.toggle('text-bg-dark', false);
                card.classList.toggle('text-bg-light', true);
            });
            accordion.forEach(item => {
                item.classList.toggle('light-theme', true);
            });
            noBg.forEach(item => {
                item.classList.toggle('light-theme', true);
            });
        }
        else
        {
            body.toggle('light-theme', false);
            elements.forEach(element => {
                element.classList.toggle('light-theme', false);
            });
            button.toggle('light-theme', false);
            tables.forEach(table => {
                table.classList.toggle('table-dark', true);
                table.classList.toggle('table-secondary', false);
                table.classList.toggle('border-secondary', true);
                table.classList.toggle('border-dark', false);
            });
            bsButtons.forEach(bsButton => {
                bsButton.classList.toggle('light-theme', false);
            });
            cards.forEach(card => {
                card.classList.toggle('text-bg-light', false);
                card.classList.toggle('text-bg-dark', true);
            });
            accordion.forEach(item => {
                item.classList.toggle('light-theme', false);
            });
            noBg.forEach(item => {
                item.classList.toggle('light-theme', false);
            });
        }
    }

    if (localStorage.getItem('theme') == null)
    {
        localStorage.setItem('theme', 'dark');
    }
    else
    {
        changeTheme(localStorage.getItem('theme'));
    }

    document.querySelector('#theme-btn').addEventListener('click', function(e) {
        if (localStorage.getItem('theme') == 'dark')
        {
            localStorage.setItem('theme', 'light');
        }
        else
        {
            localStorage.setItem('theme', 'dark');
        }

        changeTheme(localStorage.getItem('theme'));
    });

    let dropdownItems = document.querySelectorAll('.dropdown-item');

    dropdownItems.forEach(item => {
        item.addEventListener('click', function(e) {
            let tables = document.querySelectorAll('.table');
            tables.forEach(table => {
                table.style.display = 'none';
            });

            if (item.id != 'default')
            {
                let tableId = item.id + '-table';
                let tableChanged = document.querySelector(`#${tableId}`);
                tableChanged.style.display = 'block';
            }

            let dropdownBtn = document.querySelector('#tool-button');
            dropdownBtn.textContent = item.textContent;
        });
    });
});
