'use client'

import { Button } from '@/components/ui/button'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { verifySchema } from '@/schemas/verifySchema'
import { ApiResponce } from '@/types/ApiResponse'
import { zodResolver } from '@hookform/resolvers/zod'
import axios, { AxiosError } from 'axios'
import { useParams, useRouter } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'
import * as z from 'zod'
import { Toaster, toast } from "sonner"

function VerifyAccount() {

  const param = useParams<{ username: string }>()

  const form = useForm<z.infer<typeof verifySchema>>({
    resolver: zodResolver(verifySchema),
  })

  const onSubmit = async (data: z.infer<typeof verifySchema>) => {
    try {
      const response = await axios.post('/api/verify-cod', {
        username: param.username,
        code: data.code,
      })

      toast.success("✅ Success: " + response.data.masseges)   // ✅ Sonner style
    } catch (error) {
      console.error("Error is in signup of user", error)
      const axiosError = error as AxiosError<ApiResponce>
      let errorMessage = axiosError.response?.data.masseges

      toast.error("❌ Failed: " + errorMessage)   // ✅ Sonner style
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {/* Global toaster */}
      <Toaster position="top-center" richColors />  

      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Verify Your Account
          </h1>
          <p className="mb-4">Enter your Code sent to your Email</p>
        </div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="code"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Code</FormLabel>
                  <FormControl>
                    <input placeholder="code" {...field} />
                  </FormControl>
                  <FormDescription>
                    This is your public display name.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </div>
    </div>
  )
}

export default VerifyAccount