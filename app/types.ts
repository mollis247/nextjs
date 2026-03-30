export interface UserType{
    firstName: string;
    lastName: string;
    age?: number; // Optional property
    isMarried: boolean; // Optional property
    middleName?: string; // Optional property
    courses?: string[];
    email?: string;
    complexion?: string;
    address?: {
        street: string;
        city: string;
        country: string;
    };
};


export type SimpleUser = Pick<UserType, "firstName" | "lastName"> & {
    email: string;
    

};

export type UserWithoutMaritalStatus = Omit<UserType, "isMarried"> 


// export type complexUser = UserType & {
//     occupation: string;
//     hobbies: string[];
//     phoneNumber: string;
// };

export interface ComplexUser extends UserType {
    occupation: string;
    hobbies: string[];
    phoneNumber: string;
};


    
export type PostType = {
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    }
    views: number;

}
export type UserProfile = {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}