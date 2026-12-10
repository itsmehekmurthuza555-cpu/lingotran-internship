# How the Web Works

What happens when I open a website,
 step by step demonastration.
 [ Me / Browser ]
       |
       |  1. I type a URL and press Enter
       v
 [ DNS ]  --> 2. finds the website's IP address
       |
       v
 [ Server ]  <-- 3. browser sends a request (GET)
       |
       |  4. server sends a response (200 OK + HTML)
       v
 [ Browser ]  --> 5. reads HTML, then loads CSS + images
       |
       v
 [ Page shows on my screen ]
# The steps in my own words

1. **Browser** – I type the website address or name and press Enter.
2. **DNS** –  It turns the name into an IP address a number.
  eg; like google.com into an IP address (a number).
3. **Request** – browser goes to the ip address and request the server for page (get).
4. **Response** – server sends the page (HTML) back with a status code (200 = OK, 404 = not found).
5. **Page** – the browser reads the HTML, also loads the CSS and images and shows the page.