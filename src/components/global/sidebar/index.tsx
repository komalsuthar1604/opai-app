'use client'
import React from 'react' 
import { useRouter } from 'next/navigation'
import Image from "next/image"
import {Select, SelectTrigger, SelectValue ,SelectContent, SelectGroup, SelectLabel, SelectItem } from '@/components/ui/select'
import { Separator } from 'react-resizable-panels'
import { useQuery } from '@tanstack/react-query'
import { userQueryData } from '@/hooks/userQueryData'
import { getWorkSpaces } from '@/actions/workspace'
import { WorkspaceProps } from '@/types/index.type'
type Props = {
    activeWorkspaceId : string 
}

const Sidebar = ({activeWorkspaceId} : Props) =>{
    const router = useRouter()

    const {data, isFetched} = userQueryData(["user-workspaces"] ,getWorkSpaces)

    const {data : workspace} = data as WorkspaceProps
    const onChangeActiveWorkspace = (value : string) => {
        router.push(`/dashboard/${value}`)
    }

    return <div className='bg-[#111111] flex-none relative p-4 h-full w-[250px] flex flex-col gap-4 items-center overflow-hidden'>
        <div className='bg-[#111111] p-4 gap-2 justify-center items-center mb-4 absolute top-0 left-0 right-0 '>
            <Image src = "opailogo.png" height = {40} width = {40} alt = "logo"/>
            <p className='text-2xl'>Opai</p>
        </div>
        <Select
            defaultValue={activeWorkspaceId} 
            onValueChange = {onChangeActiveWorkspace}
        >
            <SelectTrigger className="mt-16 text-neutral-400 bg-transparent ">
                <SelectValue placeholder="Select a workspace "></SelectValue>
            </SelectTrigger>
            <SelectContent className='bg-[#111111] backdrop-blur-xl'>
                <SelectGroup>
                    <SelectLabel>Workspaces</SelectLabel>
                    <Separator/>
                    {workspace.workspace.map((workspace) => (
                        <SelectItem
                            key={workspace.id}
                            value={workspace.id}
                        >
                            {workspace.name}
                        </SelectItem>
                    ))}
                    {workspace.members.length > 0 &&
                        workspace.members.map((workspace) => 
                            workspace.Workspace && (
                                <SelectItem
                                    value={workspace.Workspace.id}
                                    key={workspace.Workspace.id}
                                >
                                    {workspace.Workspace.name}
                                </SelectItem>
                            )
                        )
                    }
                </SelectGroup>
            </SelectContent>
        </Select>
    </div>
}

export default Sidebar 