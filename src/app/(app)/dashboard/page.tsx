"use client"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Massege } from "@/model/User"
import { AcceptMassageSchema } from "@/schemas/acceptMassegeSchema"
import { ApiResponce } from "@/types/ApiResponse"
import { zodResolver } from "@hookform/resolvers/zod"
import axios, { AxiosError } from "axios"
import { Loader2, RefreshCcw, Clipboard } from "lucide-react"
import { User } from "next-auth"
import { useSession } from "next-auth/react"
import React, { useCallback, useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

function Page() {
  const [messages, setMessage] = useState<Massege[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isSwitchLoading, setIsSwitchLoading] = useState(false)
  const [profileUrl, setProfileUrl] = useState<string>("")

  const handelDeleteMessage = (messageId: string) => {
    setMessage(messages.filter((message) => message._id !== messageId))
  }

  const { data: session } = useSession()
  const form = useForm({
    resolver: zodResolver(AcceptMassageSchema),
  })

  const { watch, setValue, register } = form
  const acceptMessages = watch("accepMassages")

  // fetch accepting messages
  const fetchAcceptingMessages = useCallback(async () => {
    setIsSwitchLoading(true)
    try {
      const response = await axios.get<ApiResponce>("/api/accept-message")
      setValue("accepMassages", response.data.isAccesptingMasege ?? false)
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponce>
      toast.error(
        axiosError.response?.data.massage ||
          "Failed to fetch message setting"
      )
    } finally {
      setIsSwitchLoading(false)
    }
  }, [setValue])

  // fetch messages
  const fetchMessages = useCallback(
    async (refresh: boolean = false) => {
      setIsLoading(true)
      setIsSwitchLoading(false)
      try {
        const response = await axios.get<ApiResponce>("/api/get-messages")
        setMessage(response.data.masseges ?? [])

        if (refresh) {
          toast.success("Showing latest messages")
        }
      } catch (error) {
        const axiosError = error as AxiosError<ApiResponce>
        toast.error(
          axiosError.response?.data.massage || "Failed to fetch messages"
        )
      } finally {
        setIsLoading(false)
        setIsSwitchLoading(false)
      }
    },
    [setMessage]
  )

  useEffect(() => {
    if (!session || !session.user) return
    fetchMessages()
    fetchAcceptingMessages()

    if (typeof window !== "undefined") {
      const { username } = session.user as User
      const baseUrl = `${window.location.protocol}//${window.location.host}`
      setProfileUrl(`${baseUrl}/u/${username}`)
    }
  }, [session, setValue, fetchAcceptingMessages, fetchMessages])

  const handelSwitchChange = async () => {
    try {
      const response = await axios.post<ApiResponce>("/api/accept-message", {
        acceptMessages: !acceptMessages,
      })
      setValue("accepMassages", !acceptMessages)
      toast.success(response.data.massage)
    } catch (error) {
      const axiosError = error as AxiosError<ApiResponce>
      toast.error(
        axiosError.response?.data.massage || "Failed to update setting"
      )
    }
  }

  const copyToClipboard = () => {
    if (profileUrl) {
      navigator.clipboard.writeText(profileUrl)
      toast.success("Profile URL copied to clipboard")
    }
  }

  if (!session || !session.user) {
    return <div className="p-6 text-center">⚠️ Please login to continue</div>
  }

  return (
    <div className="my-8 mx-4 md:mx-8 lg:mx-auto p-6 bg-white rounded-2xl shadow-md w-full max-w-6xl">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl md:text-4xl font-bold">User Dashboard</h1>

        {/* Refresh Button */}
        <Button
          variant="outline"
          size="sm"
          onClick={(e) => {
            e.preventDefault()
            fetchMessages(true)
          }}
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
          ) : (
            <RefreshCcw className="h-4 w-4 mr-2" />
          )}
          {isLoading ? "Refreshing..." : "Refresh"}
        </Button>
      </div>

      {/* Profile URL Copy Section */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Your Unique Link</h2>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={profileUrl}
            readOnly
            className="w-full rounded-lg border px-3 py-2 bg-gray-50 text-gray-700"
          />
          <Button variant="secondary" onClick={copyToClipboard}>
            <Clipboard className="h-4 w-4 mr-1" /> Copy
          </Button>
        </div>
      </div>

      {/* Accept Messages Toggle */}
      <div className="mb-6 flex items-center gap-2 bg-gray-50 rounded-lg p-3">
        <Switch
          {...register("accepMassages")}
          checked={acceptMessages}
          onCheckedChange={handelSwitchChange}
          disabled={isSwitchLoading}
        />
        <span className="ml-2 font-medium">
          Accept Messages:{" "}
          <span className={acceptMessages ? "text-green-600" : "text-red-600"}>
            {acceptMessages ? "On" : "Off"}
          </span>
        </span>
      </div>

      <Separator />

      {/* ✅ Messages List (new design, no MessageCard) */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {messages.length > 0 ? (
          messages.map((message) => (
            <div
              key={String(message._id)}
              className="p-4 border rounded-xl shadow-sm bg-gray-50 hover:shadow-md transition"
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold text-gray-800">
                  {"Anonymous"}
                </h3>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handelDeleteMessage(String(message._id))}
                >
                  🗑 Delete
                </Button>
              </div>

              {/* Message Content */}
              <p className="text-gray-700 whitespace-pre-wrap">
                {message.content}
              </p>
            </div>
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-10">
            <p className="text-lg mb-2">No messages yet 📭</p>
            <p className="text-sm">Share your link to start receiving!</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Page
