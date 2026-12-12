let пути, пути_файлов, пути_кодов;
if (localStorage.getItem('qqq') !== null) {
    пути = JSON.parse(localStorage.getItem('qqq'));
    пути_файлов = JSON.parse(localStorage.getItem('aaa'));
    пути_кодов = JSON.parse(localStorage.getItem('sss'));
} else {
    пути = ["str"];
    пути_файлов = [""];
    пути_кодов = [""];
    localStorage.setItem('aaa', JSON.stringify(пути_файлов));
    localStorage.setItem('sss', JSON.stringify(пути_кодов));
    localStorage.setItem('qqq', JSON.stringify(пути));
}

let тек_путь = "str";
let output;
function даб_папка(имя) {
    if (!имя || имя.includes("/")) return;
    let нов_путь = тек_путь + "/" + имя;

    if (!пути.includes(нов_путь)) {
        пути.push(нов_путь);
        пути_файлов.push("");
        пути_кодов.push("");
    }
}

function доб_фаел(тип, назв) {
    if (!назв || назв.includes(":")) return;

    let b = "";
    if (тип == "1") {
        b = ":" + назв + ".text";
    } else if (тип == "2") {
        b = ":" + назв + ".coD";
    } else if (тип == "3") {
        b = ":" + назв + ".psn";
    } else {
        return;
    }

    let a = пути.indexOf(тек_путь);
    if (a !== -1 && !пути_файлов[a].includes(b)) {
        пути_файлов[a] += b;
        пути_кодов[a] += "♞";
    }
}
function смена_папки(цель) {
    if (!цель || цель === "str" || цель === "/") {
        тек_путь = "str";
        output.innerHTML += `Текущий путь: ${тек_путь}<br>`;
        return;
    }

    if (цель === "..") {
        if (тек_путь !== "str") {
            let parts = тек_путь.split("/");
            parts.pop();
            тек_путь = parts.join("/");
        }
        output.innerHTML += `Текущий путь: ${тек_путь}<br>`;
        return;
    }

    let cleanarg1 = цель.replace(/^\/+|\/+$/g, "");
    let нов_путь = тек_путь + "/" + cleanarg1;

    if (пути.includes(нов_путь)) {
        тек_путь = нов_путь;
        output.innerHTML += `Текущий путь: ${тек_путь}<br>`;
    } else {
        output.innerHTML += `<span style="color: #ff6b6b;">Ошибка: папка "${cleanarg1}" не найдена</span><br>`;
    }
}

function из_код(путь_папки, имя_файла, код) {
    let a = пути.indexOf(путь_папки);
    if (a !== -1 && !код.includes("♞")) {
        let files = пути_файлов[a].split(":").slice(1);
        let codes = пути_кодов[a].split("♞").slice(1);

        let fileIndex = files.indexOf(имя_файла);
        if (fileIndex !== -1) {
            codes[fileIndex] = код;
            пути_кодов[a] = codes.length ? "♞" + codes.join("♞") : "";
        }
    }
}

function уд_фаел(путь_папки, имя_файла) {
    let a = пути.indexOf(путь_папки);
    if (a !== -1) {
        let files = пути_файлов[a].split(":").slice(1);
        let codes = пути_кодов[a].split("♞").slice(1);

        let fileIndex = files.indexOf(имя_файла);
        if (fileIndex !== -1) {
            files.splice(fileIndex, 1);
            codes.splice(fileIndex, 1);

            пути_файлов[a] = files.length ? ":" + files.join(":") : "";
            пути_кодов[a] = codes.length ? "♞" + codes.join("♞") : "";
        }
    }
}

function пере_фаел(путь_папки, имя_файла, нов_имя) {
    if (!нов_имя || нов_имя.includes(":")) return;
    let a = пути.indexOf(путь_папки);
    if (a !== -1) {
        пути_файлов[a] = пути_файлов[a].replace(":" + имя_файла, ":" + нов_имя);
    }
}

function пере_папку(имя_папки, нов_имя) {
    if (!нов_имя || нов_имя.includes("/")) return;
    let стар_путь = тек_путь + "/" + имя_папки;
    let нов_путь = тек_путь + "/" + нов_имя;

    пути = пути.map(item => {
        if (item === стар_путь) return нов_путь;
        if (item.startsWith(стар_путь + "/")) {
            return item.replace(стар_путь + "/", нов_путь + "/");
        }
        return item;
    });
}

function уд_папку(путь_папки) {
    if (путь_папки === "str") return;

    for (let i = пути.length - 1; i >= 0; i--) {
        if (пути[i] === путь_папки || пути[i].startsWith(путь_папки + "/")) {
            пути.splice(i, 1);
            пути_файлов.splice(i, 1);
            пути_кодов.splice(i, 1);
        }
    }
}

async function от_файл(путь_папки, имя_файла) {
    let cleanResult = "";

    if (!(имя_файла.startsWith("https:") || имя_файла.startsWith("http:"))) {
        let a = пути.indexOf(путь_папки);
        if (a === -1) return;

        let files = пути_файлов[a].split(":").slice(1);
        let codes = пути_кодов[a].split("♞").slice(1);

        let fileIndex = files.indexOf(имя_файла);
        if (fileIndex === -1) {
            output.innerHTML += `Файл "${имя_файла}" не найден<br>`;
            return;
        }

        cleanResult = codes[fileIndex];
    } else {
        try {
            let response = await fetch(имя_файла);
            if (!response.ok) {
                output.innerHTML += `<span style="color: #ff6b6b;">Ошибка загрузки (${response.status}): не удалось прочитать ссылку</span><br>`;
                return;
            }
            cleanResult = await response.text();
        } catch (err) {
            output.innerHTML += `<span style="color: #ff6b6b;">Ошибка сети или CORS: ${err.message}</span><br>`;
            return;
        }
    }

    let cleanName = имя_файла.split("?")[0];

    if (cleanName.endsWith(".text") || cleanName.endsWith(".txt")) {
        output.innerHTML += cleanResult.replace(/\r?\n/g, "<br>") + "<br>";

    } else if (cleanName.endsWith(".coD")) {
        try {
            let runCode = new Function(cleanResult);
            let res = runCode();
            if (res !== undefined) {
                output.innerHTML += res + "<br>";
            }
        } catch (err) {
            output.innerHTML += "<span style=\"color: #ff6b6b;\">Ошибка выполнения:  ${err.message}</span><br>";
        }

    } else if (cleanName.endsWith(".psn")) {
        if (window.psnDepth === undefined) window.psnDepth = 0;
        if (window.psnDepth > 10) {
            output.innerHTML += "<span style=\"color: #ff6b6b;\">Ошибка .psn: превышен лимит вложенности скриптов</span><br>";
            return;
        }

        window.psnDepth++;
        try {
            let commands = cleanResult.split(/\r?\n|;/);

            for (let cmd of commands) {
                let trimmedCmd = cmd.trim();
                if (!trimmedCmd || trimmedCmd.startsWith("//") || trimmedCmd.startsWith("#")) {
                    continue;
                }
                await handleCommand(trimmedCmd);
            }
        } finally {
            window.psnDepth--;
        }
    } else {
        output.innerHTML += "Неизвестный формат файла<br>";
    }
}
async function скачать_файл(url, customName) {
    if (!url || !(url.startsWith("http://") || url.startsWith("https://"))) {
        output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: укажите корректную ссылку (http:// или https://)</span><br>';
        return;
    }

    try {
        output.innerHTML += `Загрузка...<br>`;
        let response = await fetch(url);
        if (!response.ok) {
            output.innerHTML += `<span style="color: #ff6b6b;">Ошибка загрузки (${response.status}): файл недоступен</span><br>`;
            return;
        }

        let content = await response.text();

        if (content.includes("♞")) {
            output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: скачиваемый файл содержит запрещённый символ "♞"<</span>br>';
            return;
        }

        let rawName = customName || url.split("?")[0].split("/").pop() || "file.text";
        rawName = rawName.replace(/:/g, "_");

        let finalName = rawName;
        if (finalName.endsWith(".txt")) {
            finalName = finalName.replace(/\.txt$/, ".text");
        } else if (!finalName.endsWith(".text") && !finalName.endsWith(".coD") && !finalName.endsWith(".psn")) {
            finalName += ".text";
        }

        let folderIndex = пути.indexOf(тек_путь);
        if (folderIndex === -1) return;

        let files = пути_файлов[folderIndex].split(":").slice(1);
        if (files.includes(finalName)) {
            из_код(тек_путь, finalName, content);
            output.innerHTML += `Файл "${finalName}" успешно обновлён!<br>`;
        } else {
            пути_файлов[folderIndex] += ":" + finalName;
            пути_кодов[folderIndex] += "♞" + content;
            output.innerHTML += `Файл "${finalName}" успешно скачан в "${тек_путь}"!<br>`;
        }

    } catch (err) {
        output.innerHTML += `<span style="color: #ff6b6b;">Ошибка сети или CORS: ${err.message}</span><br>`;
    }
}

let handleCommand;

async function Ping(ссылка) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 3000);
  const start = performance.now();

  try {
    await fetch(ссылка, {
      method: "HEAD",
      mode: "no-cors",
      cache: "no-store",
      signal: controller.signal,
    });
    return Math.round(performance.now() - start);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('terminal-input');
  output = document.getElementById('terminal-output');
  const terminalBox = document.getElementById('terminal-box');
  const iframe = document.getElementById('iframe');
  iframe.style.display = 'none';

  if (!input || !output) return;

  function getFormattedDateTime() {
    const now = new Date();
    const localTime = now.toLocaleTimeString();
    const localDate = now.toLocaleDateString('ru-RU', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const offsetHours = -now.getTimezoneOffset() / 60;
    const formattedOffset = offsetHours >= 0 ? `+${offsetHours}` : offsetHours;

    return `Терменал запущен: ${localDate}, ${localTime}<br>Часовой пояс: ${timeZone} (UTC${formattedOffset})<br>Введите 'help' для списка команд.<br><br>`;
  }

  output.innerHTML = getFormattedDateTime();

  terminalBox.addEventListener('click', () => {
    input.focus();
  });

  input.addEventListener('keydown', async (event) => {
    if (event.key === 'Enter') {
      const commandText = input.value;
      output.innerHTML += `<span class="prompt">${тек_путь} $</span> ${commandText}<br>`;
      input.value = '';

      await handleCommand(commandText);
      terminalBox.scrollTop = terminalBox.scrollHeight;
    }
  });

  handleCommand = async function(command) {
    const trimmed = command.trim();
    if (trimmed === '') return;

    const args = trimmed.split(/\s+/);
    const mainCommand = args[0].toLowerCase();
    const arg1 = args[1];
    const arg2 = args[2];

    switch (mainCommand) {
      case 'meow':
        output.innerHTML += 'Мяу<br>';
        break;

      case 'help':
      case '?':
        output.innerHTML += [
          'Доступные команды:',
          'help (?) — список команд',
          'about — о проекте',
          'clear — очистить экран',
          'data — дата и время',
          'ls — показать папки и файлы',
          'cd [папка | ..] — перейти в папку',
          'mkdir [имя] — создать папку',
          'touch [1|2|3] [имя] — создать файл (1: .text, 2: .coD, 3: .psn)',
          'write [файл] [текст] — записать текст или код в файл',
          'append [файл] [текст] — дописать строку в конец файла',
          'open [файл | ссылка] — открыть или запустить файл',
          'download [ссылка] [имя] — скачать файл в текущую папку',
          'mv [старое_имя] [новое_имя] — переименовать файл или папку',
          'rm [имя] — удалить файл или папку',
          'reset  — сброс до заводских (СТОП СЕГОДНЯ ДЕТЛАИН )',
          'ping [ссылка] — проверить пинг сайта',
          'open_web [ссылка] — открыть сайт в окне',
          'remox [Название-проекта] — открыть проект если такового нет то просто консоль на весь икран (да блять как икран пишется сука ошибка :) )',
          'meow — мяукнуть (не пиши умрешь )'
        ].join('<br>') + '<br>';
        break;
      case 'Z-ljnjvfqyth.z-rhenjq':
          output.innerHTML += "да согласен"
          break;

      case 'помогите':
        output.innerHTML += 'Мне тоже нужна помощь.<br>';
        break;

      case 'about':
        output.innerHTML += 'Это мой проект который я накодил я сам не ванга не знаю что именно но точно уверен что отлично вышло.<br>';
        break;

      case 'append':
        if (arg1 && args.length >= 3) {
          let newContent = args.slice(2).join(' ');
          let folderIndex = пути.indexOf(тек_путь);
          let files = пути_файлов[folderIndex].split(":").slice(1);
          let codes = пути_кодов[folderIndex].split("♞").slice(1);

          let fileIndex = files.indexOf(arg1);
          if (fileIndex === -1) {
            output.innerHTML += `<span style="color: #ff6b6b;">Ошибка: файл "${arg1}" не найден</span><br>`;
            break;
          }
          if (newContent.includes("♞")) {
            output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: символ "♞" запрещён</span><br>';
            break;
          }

          let oldContent = codes[fileIndex];
          let combined = oldContent ? oldContent + "\n" + newContent : newContent;

          из_код(тек_путь, arg1, combined);
          output.innerHTML += `Строка добавлена в "${arg1}"<br>`;
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: формат — append [имя_файла] [текст или команда]</span><br>';
        }
        break;

      case 'wait':
        let seconds = parseFloat(arg1);
        if (!isNaN(seconds) && seconds > 0) {
          await new Promise(resolve => setTimeout(resolve, seconds * 1000));
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: укажите время в секундах (например: wait 1.5)</span><br>';
        }
        break;

      case 'clear':
        output.innerHTML = '';
        break;
      case 'reset':
        пути = ["str"];
        пути_файлов = [""];
        пути_кодов = [""];
        тек_путь = "str";

        output.innerHTML = 'Система сброшена до заводских настроек.<br>';
        break;

      case 'open_web':
        if (arg1) {
            if (arg1 !== "none") {
                output.innerHTML += `Открываю: ${arg1}.<br>`;
                iframe.src = arg1;
                if (currentProject.Id) {
                    window.open(arg1);
                } else{
                    iframe.style.display = 'grid';
                }
            } else {
                iframe.style.display = 'none';
            }
        } else {
          output.innerHTML += '<span style="color: #ff976b;">Предупреждение: укажите, что нужно открыть (например: open_web https://liveinternet.ru).</span><br>';
          iframe.style.display = 'none';
        }
        break;

      case 'data':
        output.innerHTML += getFormattedDateTime();
        break;

      case 'ping':
        if (arg1) {
          const ms = await Ping(arg1);
          output.innerHTML += (ms !== null ? `${ms} ms ${arg1}<br>` : 'Недоступен<br>');
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: укажите ссылку (например: ping https://liveinternet.ru).</span><br>';
        }
        break;

      case 'open':
        if (arg1) {
          await от_файл(тек_путь, arg1);
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: укажите имя файла (например: open test.text или open ссылка)</span><br>';
        }
        break;

      case 'cd':
        смена_папки(arg1);
        break;
      case 'remox':
        if (arg1) {
            window.location.search = '?project=${arg1}';
        } else {
          output.innerHTML += '<span style="color: #ff976b;">Предупреждение: укажите имя поректа которую хотите открыть (например: remox 8_Вареник_VPN)</span><br>';
          window.location.search = '?project=${arg1}';
        }
      break;
      case 'download':
        if (arg1) {
          await скачать_файл(arg1, arg2);
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: формат — download [ссылка] [необязательное_имя]</span><br>';
        }
        break;

      case 'ls':
        let a = пути.indexOf(тек_путь);
        if (a !== -1) {
          let subFolders = пути
            .filter(p => p.startsWith(тек_путь + "/"))
            .map(p => p.slice(тек_путь.length + 1))
            .filter(p => !p.includes("/"))
            .map(f => `[Папка] ${f}`);

          let files = пути_файлов[a].split(":").slice(1);
          let allItems = [...subFolders, ...files];

          output.innerHTML += allItems.length
            ? allItems.join('<br>') + '<br>'
            : 'Папка пуста<br>';
        }
        break;

      case 'write':
        if (arg1 && args.length >= 3) {
          let content = args.slice(2).join(' ');
          let folderIndex = пути.indexOf(тек_путь);
          let files = пути_файлов[folderIndex].split(":").slice(1);

          if (!files.includes(arg1)) {
            output.innerHTML += `<span style="color: #ff6b6b;">Ошибка: файл "${arg1}" не найден в текущей папке</span><br>`;
            break;
          }

          if (content.includes("♞")) {
            output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: символ "♞" запрещён в содержимом файла</span><br>';
            break;
          }

          из_код(тек_путь, arg1, content);
          output.innerHTML += `Данные успешно записаны в "${arg1}"<br>`;
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: формат — write [имя_файла] [текст или код]</span><br>';
        }
        break;

      case 'mkdir':
        if (arg1) {
          даб_папка(arg1);
          output.innerHTML += `Папка "${arg1}" создана<br>`;
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: укажите имя папки</span><br>';
        }
        break;

      case 'rm':
        if (!arg1) {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: укажите имя файла или папки (например: rm test.text)</span><br>';
          break;
        }

        let folderIdx = пути.indexOf(тек_путь);
        let filesList = folderIdx !== -1 ? пути_файлов[folderIdx].split(":").slice(1) : [];
        let arg1FolderPath = тек_путь + "/" + arg1;

        if (filesList.includes(arg1)) {
          уд_фаел(тек_путь, arg1);
          output.innerHTML += `Файл "${arg1}" удалён<br>`;
        } else if (пути.includes(arg1FolderPath)) {
          уд_папку(arg1FolderPath);
          output.innerHTML += `Папка "${arg1}" и её содержимое удалены<br>`;
        } else {
          output.innerHTML += `<span style="color: #ff6b6b;">Ошибка: "${arg1}" не найден в текущей папке</span><br>`;
        }
        break;

      case 'mv':
        if (!arg1 || !arg2) {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: формат — mv [старое_имя] [новое_имя]</span><br>';
          break;
        }

        let curFolderIdx = пути.indexOf(тек_путь);
        let curFiles = curFolderIdx !== -1 ? пути_файлов[curFolderIdx].split(":").slice(1) : [];
        let oldFolderPath = тек_путь + "/" + arg1;

        if (curFiles.includes(arg1)) {
          if (arg2.includes(":")) {
            output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: символ ":" запрещён в имени файла</span><br>';
            break;
          }
          пере_фаел(тек_путь, arg1, arg2);
          output.innerHTML += `Файл "${arg1}" переименован в "${arg2}"<br>`;
        } else if (пути.includes(oldFolderPath)) {
          if (arg2.includes("/")) {
            output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: символ "/" запрещён в имени папки</span><br>';
            break;
          }
          пере_папку(arg1, arg2);
          output.innerHTML += `Папка "${arg1}" переименована в "${arg2}"<br>`;
        } else {
          output.innerHTML += `<span style="color: #ff6b6b;">Ошибка: "${arg1}" не найден в текущей папке</span><br>`;
        }
        break;

      case 'touch':
        if (arg1 && arg2) {
          доб_фаел(arg1, arg2);
          output.innerHTML += `Файл "${arg2}" создан<br>`;
        } else {
          output.innerHTML += '<span style="color: #ff6b6b;">Ошибка: формат команды — touch [тип 1-3] [имя]</span><br>';
        }
        break;

      default:
        output.innerHTML += `<span style="color: #ff6b6b;">Ошибка: я не понял твои буковки "${command}" напиши "help" там всё чо я понимаю.</span><br>`;
    }

    localStorage.setItem('aaa', JSON.stringify(пути_файлов));
    localStorage.setItem('sss', JSON.stringify(пути_кодов));
    localStorage.setItem('qqq', JSON.stringify(пути));
    output.innerHTML += '<br>';
    };
});
