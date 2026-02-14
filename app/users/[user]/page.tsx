import React from "react";
import UserTop from "@/app/components/UserTop";
import UserDetail from "@/app/components/UserDetail";


interface User {
    id: string;
    username: string;
    email: string;
    birthday: string;
}

const UsersPage = async (
    { params, }: { params: Promise<{ slug: string }>}
) => {
    const { slug } = await params;
    console.log(slug);
    return (
        <div>
            <UserTop></UserTop>
            <UserDetail></UserDetail>
        </div>
    )
}

export default UsersPage;