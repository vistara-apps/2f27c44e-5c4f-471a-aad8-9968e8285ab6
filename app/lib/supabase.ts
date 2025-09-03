import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress: string;
  createdAt: string;
}

export interface RemixProject {
  projectId: string;
  projectName: string;
  creatorId: string;
  audioFileUrl: string;
  stemsData: any;
  createdAt: string;
  updatedAt: string;
}

export interface RemixVersion {
  versionId: string;
  projectId: string;
  arrangementData: any;
  exportedFileUrl?: string;
  createdAt: string;
}

export interface Collaborator {
  projectId: string;
  userId: string;
  permissionLevel: 'read' | 'write' | 'admin';
}

// Database operations
export const db = {
  users: {
    create: async (user: Omit<User, 'createdAt'>) => {
      const { data, error } = await supabase
        .from('users')
        .insert({ ...user, createdAt: new Date().toISOString() })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    findByWallet: async (walletAddress: string) => {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('walletAddress', walletAddress)
        .single();
      
      if (error && error.code !== 'PGRST116') throw error;
      return data;
    }
  },

  projects: {
    create: async (project: Omit<RemixProject, 'projectId' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await supabase
        .from('remix_projects')
        .insert({
          ...project,
          projectId: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    findByUser: async (userId: string) => {
      const { data, error } = await supabase
        .from('remix_projects')
        .select('*')
        .eq('creatorId', userId)
        .order('updatedAt', { ascending: false });
      
      if (error) throw error;
      return data;
    },

    update: async (projectId: string, updates: Partial<RemixProject>) => {
      const { data, error } = await supabase
        .from('remix_projects')
        .update({ ...updates, updatedAt: new Date().toISOString() })
        .eq('projectId', projectId)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    }
  },

  versions: {
    create: async (version: Omit<RemixVersion, 'versionId' | 'createdAt'>) => {
      const { data, error } = await supabase
        .from('remix_versions')
        .insert({
          ...version,
          versionId: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        })
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    findByProject: async (projectId: string) => {
      const { data, error } = await supabase
        .from('remix_versions')
        .select('*')
        .eq('projectId', projectId)
        .order('createdAt', { ascending: false });
      
      if (error) throw error;
      return data;
    }
  },

  collaborators: {
    add: async (collaboration: Collaborator) => {
      const { data, error } = await supabase
        .from('collaborators')
        .insert(collaboration)
        .select()
        .single();
      
      if (error) throw error;
      return data;
    },

    findByProject: async (projectId: string) => {
      const { data, error } = await supabase
        .from('collaborators')
        .select(`
          *,
          users!inner(userId, farcasterId, walletAddress)
        `)
        .eq('projectId', projectId);
      
      if (error) throw error;
      return data;
    }
  }
};

// Real-time subscriptions
export const subscribeToProject = (projectId: string, callback: (payload: any) => void) => {
  return supabase
    .channel(`project_${projectId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'remix_projects',
        filter: `projectId=eq.${projectId}`,
      },
      callback
    )
    .subscribe();
};

export const subscribeToCollaboration = (projectId: string, callback: (payload: any) => void) => {
  return supabase
    .channel(`collaboration_${projectId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'collaborators',
        filter: `projectId=eq.${projectId}`,
      },
      callback
    )
    .subscribe();
};
