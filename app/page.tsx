"use client";

import { useTodos } from "@/hooks/useTodos";
import { TodoInput } from "@/components/TodoInput";
import { TodoList } from "@/components/TodoList";

export default function Home() {
  const { todos, hydrated, addTodo, toggleTodo, deleteTodo } = useTodos();

  const activeCount = todos.filter((t) => !t.completed).length;

  return (
    <main className="min-h-screen flex items-start justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">ToDo</h1>
          {hydrated && todos.length > 0 && (
            <p className="mt-1 text-sm text-slate-500">
              残り <span className="font-semibold text-indigo-500">{activeCount}</span> 件
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 space-y-5">
          <TodoInput onAdd={addTodo} />
          {hydrated ? (
            <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
          ) : (
            <div className="text-center py-8 text-slate-400 text-sm">読み込み中...</div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-slate-400">
          タスクはブラウザに保存されます
        </p>
      </div>
    </main>
  );
}
