import React from "react";
import UserCard from "../components/UserCard";

const UsersPage = () => {
    return (
        <div className="flex flex-row w-full">
            <UserCard></UserCard>
            <UserCard></UserCard>
            <UserCard></UserCard>
            <UserCard></UserCard>
        </div>
        
    )
}

export default UsersPage;