import { Spinner } from '@/components/ui/spinner'
import React from 'react'

type Props = {}
const AuthLoading = (props : Props) =>{
    return (
        <div className='flex h-screen w-full justify-center itmes-center'>
            <Spinner/>
        </div>
    )
}

export default AuthLoading