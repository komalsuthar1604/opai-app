import { onAuthenticateUser } from '@/actions/user'
import React from 'react' 
import {redirect} from 'next/navigation'
type Props = {} 

const DashboardPage = async (props: Props) => {
    //Authenticate the user 
    const auth = await onAuthenticateUser()
    if(auth.status === 200 || auth.status === 201){
        return redirect(`/dashboard/${auth.user?.workspace[0].id}`)
    }
    if(auth.status === 400 || auth.status === 500 || auth.status === 404){
        return redirect('/auth/sign-in')
    }
    return <div className='bg-white text-red-600'>
        i love you 
    </div>
}
export default DashboardPage 