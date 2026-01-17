import { mutation } from "./_generated/server";
import {v} from "convex/values"
import { query } from "./_generated/server";

export const CreateNewUser = mutation({
    args:{
        name:v.string(),
                email:v.string(),
                pictureURL:v.string(),
                credits:v.number()
    },
    handler : async(ctx,args) => {
           const user  = await ctx.db.query('users').filter((q) =>q.eq(q.field('email'),args.email)).collect();

           if(!user[0]?.email) {
            const userData = {
                    name:args.name,
                    email:args.email,
                    pictureURL:args.pictureURL,
                    credits:3
            }
                const result = await ctx.db.insert('users',userData)
                    
            
                return await ctx.db.get(result);
           }

           return user[0];

    }
})

export const UpdateUserCredits = mutation({
    args: {
        userId: v.id('users'),
        newCredits: v.number()
    },
    handler: async (ctx, args) => {
        const result = await ctx.db.patch(args.userId, {
            credits: args.newCredits
        });
        return await ctx.db.get(args.userId);
    }
})

export const AddCreditsForTesting = mutation({
    args: {
        email: v.string(),
        creditsToAdd: v.number()
    },
    handler: async (ctx, args) => {
        const user = await ctx.db.query('users').filter((q) => q.eq(q.field('email'), args.email)).collect();
        
        if (!user[0]) {
            throw new Error('User not found');
        }
        
        const currentCredits = user[0].credits || 0;
        const newCredits = currentCredits + args.creditsToAdd;
        
        const result = await ctx.db.patch(user[0]._id, {
            credits: newCredits
        });
        
        return await ctx.db.get(user[0]._id);
    }
})

export const listUsers = query({
  args: {},
  handler: async (ctx, args) => {
    return await ctx.db.query("users").collect();
  }
});