'use client';

import { useState } from 'react';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import { Todo, FilterType } from '@/types';

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');

  const addTodo = (text: string) => {
    if (!text.trim()) return;
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    if (!newText.trim()) return;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: newText.trim() } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodosCount = todos.filter((t) => !t.completed).length;
  const completedTodosCount = todos.filter((t) => t.completed).length;

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 py-12 px-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-indigo-600 tracking-tight mb-2">
            ✅ Todo App
          </h1>
          <p className="text-gray-500 text-sm">
            Stay organized, stay productive
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {/* Stats Bar */}
          <div className="bg-indigo-600 px-6 py-4 flex justify-between items-center text-white">
            <div className="text-sm">
              <span className="font-bold text-lg">{activeTodosCount}</span>
              <span className="ml-1 opacity-80">task{activeTodosCount !== 1 ? 's' : ''} remaining</span>
            </div>
            <div className="text-sm opacity-80">
              {completedTodosCount} completed
            </div>
          </div>

          {/* Input */}
          <div className="p-6 border-b border-gray-100">
            <TodoInput onAdd={addTodo} />
          </div>

          {/* Filter */}
          <div className="px-6 py-3 border-b border-gray-100 bg-gray-50">
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              onClearCompleted={clearCompleted}
              completedCount={completedTodosCount}
            />
          </div>

          {/* Todo List */}
          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />

          {/* Empty State */}
          {filteredTodos.length === 0 && (
            <div className="py-16 text-center">
              <div className="text-5xl mb-4">
                {filter === 'completed' ? '🎉' : filter === 'active' ? '🎯' : '📝'}
              </div>
              <p className="text-gray-400 font-medium">
                {filter === 'completed'
                  ? 'No completed tasks yet'
                  : filter === 'active'
                  ? 'No active tasks'
                  : 'Add your first task above!'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-xs mt-6">
          Double-click a task to edit it
        </p>
      </div>
    </main>
  );
}
