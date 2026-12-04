import { IBuildTopics, TThemeTopics, ISidebarTopics } from "docs/types";
import { getTopicSubtitle, getThemeMenu } from "docs/utils";
import { emoji } from "docs/constants";

import { rootPath } from "docs/wiki/constants";

const path = rootPath + "node-js/node-js/";
const title = "Node.js";
const theme: TThemeTopics = "react";

const topics: ISidebarTopics[] = [
  {
    title: "Теория",
    children: [
      ["theory/architecture", emoji.star + "Архитектура Node.js"],
      ["theory/event-loop", emoji.star + "Event Loop"],
      ["theory/thread-pool", emoji.star + "Thread Pool"],
      ["theory/libuv", emoji.star + "libuv"],
    ],
  },
  {
    title: "Основное",
    children: [
      ["main/info", getTopicSubtitle("info")],
      ["main/stream", emoji.fire + "Node.js Stream"],
    ],
  },
  {
    title: "Модуль <u-code-text>fs</u-code-text>",
    children: [
      ["module-fs/fs", "Команды"],
      ["module-fs/readFile", getThemeMenu("method", ["readFile", "writeFile"])],
      [
        "module-fs/appendFile",
        getThemeMenu("method", ["appendFile", "unlink"]),
      ],
      ["module-fs/existsSync", getThemeMenu("method", ["existsSync"])],
      ["module-fs/mkdir", getThemeMenu("method", ["mkdir", "rmdir"])],
      [
        "module-fs/createReadStream",
        getThemeMenu("method", ["createReadStream", "createWriteStream"]),
      ],
    ],
  },
  {
    title: "Методы",
    children: [["methods/pipe", getThemeMenu("method", [".pipe"])]],
  },
  {
    title: "Встроенные модули",
    children: [
      ["nodejs-modules/http", getThemeMenu("packages", ["http"])],
      ["nodejs-modules/path", getThemeMenu("packages", ["path"])],
      ["nodejs-modules/events", getThemeMenu("packages", ["events"])],
      ["nodejs-modules/util", getThemeMenu("packages", ["util"])],
      ["nodejs-modules/os", getThemeMenu("packages", ["os"])],
      [
        "nodejs-modules/worker_threads",
        getThemeMenu("packages", ["worker_threads"]),
      ],
    ],
  },
  {
    title: "Пакеты",
    children: [
      ["package/body-parser", getThemeMenu("packages", ["body-parser"])],
      ["package/nodemailer", getThemeMenu("packages", ["nodemailer"])],
      ["package/nodemon", getThemeMenu("packages", ["nodemon"])],
      ["package/rimraf", getThemeMenu("packages", ["rimraf"])],
    ],
  },
  {
    title: "Модули",
    children: [["modules/module-system", emoji.theory + "Модульная система"]],
  },
  {
    title: "ES6 Modules",
    child: true,
    children: [
      [
        "modules/module-es6-command",
        getThemeMenu("method", ["import", "export"]),
      ],
      ["modules/module-es6-use", "Usage Node.js, Browser"],
    ],
  },
  {
    title: "RequireJS",
    child: true,
    children: [
      ["modules/require-js-structure", emoji.theory + "Структура модуля"],
      [
        "modules/require-js-command",
        getThemeMenu("method", ["require", "module.exports"]),
      ],
    ],
  },
];

export default { topics, path, title, theme } satisfies IBuildTopics;
