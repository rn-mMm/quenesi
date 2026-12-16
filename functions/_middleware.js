export async function onRequest(context) {
  const response = await context.next();

  const contentType = response.headers.get("content-type");
  if (contentType && contentType.includes("text/html")) {

    const metaTags = `
      <title>Сайт с проектами (моими)</title>
      <meta name="description" content="[ВСТАВЬТЕ_СЮДА_ТЕКСТ]" />
      <link rel="canonical" href="https://quenesi.pages.dev/" />
      
      <meta property="og:title" content="Сайт с проектами (моими)" />
      <meta property="og:description" content="[ВСТАВЬТЕ_СЮДА_ТЕКСТ]" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://quenesi.pages.dev/" />
      <meta property="og:image" content="https://quenesi.pages.dev/tg.png" />
      <meta property="og:image:alt" content="Сайт с проектами (моими)" />
      <meta property="og:site_name" content="GUENESI" />
      <meta property="og:locale" content="en_US" />
      
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Сайт с проектами (моими)" />
      <meta name="twitter:description" content="[ВСТАВЬТЕ_СЮДА_ТЕКСТ]" />
      <meta name="twitter:image" content="https://quenesi.pages.dev/tg.png" />
      <meta name="twitter:image:alt" content="Сайт с проектами (моими)" />
      <meta name="twitter:site" content="@coddy_tech" />
    `;

    const loaderHTML = `
    <div class="gtranslate_wrapper"></div>
    <script>window.gtranslateSettings = {"default_language":"ru","native_language_names":true,"detect_browser_language":true,"languages":["ru","en"],"wrapper_selector":".gtranslate_wrapper"}</script>
    <script src="https://cdn.gtranslate.net/widgets/latest/lc.js" defer></script>
    <div id="page-loader" class="QWER1111111TY" > 
        <div class="animated-element">
          <img src="../картинки/pfuheibr.svg" />
        </div>
    </div>
    <style>
        .QWER1111111TY { 
            position: fixed !important;
            top: 0; 
            left: 0; 
            width: 100%; 
            height: 100%; 
            background: linear-gradient(-45deg, #fff8e0, #fdf1cb, #fffbf0);
            background-size: 400% 400%;
            animation: gradientAnimation 8s ease infinite;            
            display: flex; 
            justify-content: center; 
            align-items: center; 
            z-index: 2147483647 !important;
            transition: opacity 0.4s ease, visibility 0.4s ease;
        }
        @keyframes gradientAnimation {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        @keyframes flip {
          0% { transform: perspective(400px) rotateY(0); }
          40% { transform: perspective(400px) rotateY(-180deg); }
          100% { transform: perspective(400px) rotateY(-360deg); }
        }
        
        .animated-element {
          transform: scale(0.8);
          animation: flip 2s linear infinite normal none;
        }
        
        @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        
        .loader-fade-out { 
            opacity: 0 !important;
            visibility: hidden !important;
         }
        @media (max-width: 768px) {
        
            .animated-element {
                transform: scale(0.5);
            }
            
        }
    </style>
    `;

    const loaderScript = `
    <script>
        (function() {
            var startTime = Date.now();
            const pageName = window.location.pathname.split('/').pop();
            if (pageName === "фигма.html" || pageName === "о_проекте.html" || pageName === "галерея.html") {
              window.addEventListener('load', function () {
                  var loader = document.getElementById('page-loader');
                  if (!loader) return;
                  var elapsedTime = Date.now() - startTime;
                  var remainingTime = Math.max(0, 200 - elapsedTime);
                  setTimeout(function() {
                      loader.classList.add('loader-fade-out');
                      setTimeout(function() { loader.remove(); }, 400);
                  }, remainingTime);
              });
            } else {
              window.addEventListener('DOMContentLoaded', function () {
                  var loader = document.getElementById('page-loader');
                  if (!loader) return;
                  var elapsedTime = Date.now() - startTime;
                  var remainingTime = Math.max(0, 200 - elapsedTime);
                  setTimeout(function() {
                      loader.classList.add('loader-fade-out');
                      setTimeout(function() { loader.remove(); }, 400);
                  }, remainingTime);
              });                
            }
        })();
    </script>
    `;

    return new HTMLRewriter()
      .on("head", {
        element(el) {
          el.append(metaTags, { html: true });
        },
      })
      .on("body", {
        element(el) {
          el.prepend(loaderHTML, { html: true });
        },
      })
      .on("body", {
        element(el) {
          el.append(loaderScript, { html: true });
        },
      })
      .transform(response);
  }

  return response;
}
