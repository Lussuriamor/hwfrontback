import { Platform } from "react-native";
import { Todo } from "@/types/todo";

const getApiUrl = () => {
  if (Platform.OS === "android") {
    return "http://10.0.2.2:5000/todos";
  }

  return "http://localhost:5000/todos";
};

const API_URL = getApiUrl();

export const getTodos = async (): Promise<Todo[]> => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch todos");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log("API Error:", error);
    return [];
  }
};