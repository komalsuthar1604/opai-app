import React from "react";
import { onAuthenticateUser } from "@/actions/user";
import { redirect } from "next/navigation";
import { verifyAccessToWorkspace, getWorkspaceFolders ,getAllUserVideos,getWorkSpaces,getNotifications } from "@/actions/workspace";
import Sidebar from "@/components/global/sidebar/index";
import {
    dehydrate , 
    HydrationBoundary , 
    QueryClient , 
} from '@tanstack/react-query'

type Props = {
    params: Promise<{ workspaceId: string }> 
    children: React.ReactNode 
} 

const Layout = async ({ params, children }: Props) => {
    const { workspaceId } = await params;
    const auth = await onAuthenticateUser(); 
    
    if (auth.status !== 200 || !auth.user) {
        return redirect('/auth/sign-in');
    }

    if (!auth.user.workspace || !auth.user.workspace.length) {
        return redirect('/auth/sign-in'); 
    }
    // const hasAccess = await verifyAccessToWorkspace(workspaceId);
    
    // if (hasAccess.status !== 200) {
    //     return redirect(`/dashboard/${auth.user.workspace[0].id}`); 
    // }
    // if(!hasAccess.data?.workspace) return null ; 
     const query = new QueryClient()

await query.prefetchQuery({
  queryKey: ['workspace-folders'],
  queryFn: () => getWorkspaceFolders(workspaceId),
})

await query.prefetchQuery({
  queryKey: ['user-videos'],
  queryFn: () => getAllUserVideos(workspaceId),
})

await query.prefetchQuery({
  queryKey: ['user-workspaces'],
  queryFn: () => getWorkSpaces(),
})

await query.prefetchQuery({
  queryKey: ['user-notifications'],
  queryFn: () => getNotifications(),
})

return <HydrationBoundary state={dehydrate(query)}>
    <div className="flex h-screen w-screen" >
        <Sidebar activeWorkspaceId = {workspaceId}/>

        <main className="flex-1 h-full overflow-y-auto p-4">
        <p className="bg-white text-black ">i love you too </p>
          {children}
        </main>
    </div>
</HydrationBoundary>
} 

export default Layout;