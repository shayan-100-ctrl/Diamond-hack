// Generate a random user agent string
var userAgent = [
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:89.0) Gecko/20100101 Firefox/89.0",
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:89.0) Gecko/20100101 Firefox/89.0",
  "Mozilla/5.0 (X11; Linux x86_64; rv:89.0) Gecko/20100101 Firefox/89.0"
][Math.floor(Math.random() * 6)];

// Generate a random referrer string
var referrer = [
  "https://www.google.com",
  "https://www.bing.com",
  "https://www.yahoo.com",
  "https://www.facebook.com",
  "https://www.twitter.com",
  "https://www.instagram.com"
][Math.floor(Math.random() * 6)];

// Generate a random IP address
var ip = Math.floor(Math.random() * 256) + "." +
         Math.floor(Math.random() * 256) + "." +
         Math.floor(Math.random() * 256) + "." +
         Math.floor(Math.random() * 256);

// Create a new XMLHttpRequest object
var xhr = new XMLHttpRequest();

// Set the request method and URL
xhr.open("POST", "https://www.freefire.com/diamonds/claim");

// Set the request headers
xhr.setRequestHeader("Content-Type", "application/json");
xhr.setRequestHeader("X-Requested-With", "XMLHttpRequest");
xhr.setRequestHeader("User-Agent", userAgent);
xhr.setRequestHeader("Referer", referrer);
xhr.setRequestHeader("X-Forwarded-For", ip);

// Set the request body
xhr.send(JSON.stringify({
  "username": "your_username",
  "password": "your_password",
  "device_id": Math.random().toString(36).substring(2, 15),
  "device_name": "FreeFire_" + Math.random().toString(36).substring(2, 15)
}));

// Check if the request was successful
if (xhr.status === 200) {
  console.log(xhr.responseText);
} else {
  console.error(xhr.statusText);
}