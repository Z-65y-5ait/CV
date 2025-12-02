document.addEventListener("DOMContentLoaded", function ()
{
    const el = document.querySelector(".typed");
    if (!el)
        return;
    const text = el.textContent.trim();
    let i = 0;
    let deleting = false;
    function type()
    {
        if (!deleting && i <= text.length)
        {
            el.textContent = text.substring(0, i);
            i++;
        }
        else if (deleting && i >= 0)
        {
            el.textContent = text.substring(0, i);
            i--;
        }
        if (i > text.length)
        {
            deleting = true;
            setTimeout(type, 800);
            return;
        }
        if (i < 0)
        {
            deleting = false;
            i = 0;
            setTimeout(type, 800);
            return;
        }
        setTimeout(type, 120);
    }
    type();
});

