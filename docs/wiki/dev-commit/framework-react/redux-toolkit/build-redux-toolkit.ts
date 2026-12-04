import { IBuildTopics, TThemeTopics, ISidebarTopics } from "docs/types";
import { getTopicSubtitle, getThemeMenu } from "docs/utils";

import { rootPath } from "docs/wiki/constants";

const path = rootPath + "framework-react/redux-toolkit/";
const title = "✅ Redux Toolkit";
const theme: TThemeTopics = "actual";

const topics: ISidebarTopics[] = [
  {
    title: "Основы",
    children: [
      ["main/info", getTopicSubtitle("info")],
      ["main/install", getTopicSubtitle("install")],
    ],
  },
  {
    title: "API",
    children: [["api/createSlice", getThemeMenu("method", ["createSlice"])]],
  },
];

export default { topics, path, title, theme } satisfies IBuildTopics;
