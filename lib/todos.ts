import { supabase } from './supabase'

export type Todo = {
  id: string
  title: string
  is_done: boolean
  created_at: string
  updated_at: string
}

/** 新しい TODO を作成する */
export async function createTodo(title: string) {
  const { data, error } = await supabase
    .from('todos')
    .insert({ title, is_done: false })
    .select()
    .single()

  if (error) throw error
  return data as Todo
}

/** TODO を全件取得する（作成日時の降順） */
export async function getTodos() {
  const { data, error } = await supabase
    .from('todos')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Todo[]
}

/** 指定した TODO の title を更新する */
export async function updateTodoTitle(id: string, title: string) {
  const { data, error } = await supabase
    .from('todos')
    .update({ title, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Todo
}

/** 指定した TODO の完了/未完了を切り替える */
export async function toggleTodoDone(id: string, is_done: boolean) {
  const { data, error } = await supabase
    .from('todos')
    .update({ is_done, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data as Todo
}

/** 指定した TODO を削除する */
export async function deleteTodo(id: string) {
  const { error } = await supabase
    .from('todos')
    .delete()
    .eq('id', id)

  if (error) throw error
}
