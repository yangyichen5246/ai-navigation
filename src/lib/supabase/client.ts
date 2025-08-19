import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// 在构建时使用模拟客户端
const createMockClient = () => {
  return {
    from: () => ({
      select: () => ({
        eq: () => ({
          order: () => ({
            then: (callback: (result: { data: any[]; error: null }) => void) => {
              callback({ data: [], error: null })
            }
          })
        }),
        order: () => ({
          then: (callback: (result: { data: any[]; error: null }) => void) => {
            callback({ data: [], error: null })
          }
        }),
        in: () => ({
          then: (callback: (result: { data: any[]; error: null }) => void) => {
            callback({ data: [], error: null })
          }
        }),
        then: (callback: (result: { data: any[]; error: null }) => void) => {
          callback({ data: [], error: null })
        }
      }),
      insert: () => ({
        select: () => ({
          single: () => ({
            then: (callback: (result: { data: any; error: null }) => void) => {
              callback({ data: null, error: null })
            }
          })
        })
      }),
      update: () => ({
        eq: () => ({
          select: () => ({
            single: () => ({
              then: (callback: (result: { data: any; error: null }) => void) => {
                callback({ data: null, error: null })
              }
            })
          })
        })
      }),
      delete: () => ({
        eq: () => ({
          then: (callback: (result: { error: null }) => void) => {
            callback({ error: null })
          }
        })
      })
    })
  }
}

// 检查是否是构建时
const isBuildTime = process.env.NODE_ENV === 'production' && !supabaseUrl?.includes('placeholder')

export const supabase = isBuildTime ? createMockClient() : createClient(supabaseUrl || '', supabaseAnonKey || '')

// 服务端使用的客户端（如果有 service role key）
export const createServerClient = () => {
  if (isBuildTime) {
    return createMockClient()
  }
  
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  
  if (!serviceRoleKey) {
    throw new Error('Missing SUPABASE_SERVICE_ROLE_KEY environment variable')
  }
  
  return createClient(supabaseUrl || '', serviceRoleKey)
} 