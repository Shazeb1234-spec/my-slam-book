'use client'
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"


//   const [quote, setQuote] = useState("")

  interface Store {
    name : string
    message : string
  }

export default function Page() {

    const [name, setName] = useState("")
    const [message, setMessage] = useState("")
    const [store, setStore] = useState<Store[]>([])
    

  return (

  

    <div className="flex flex-col gap-4 justify-center items-center h-screen" >

   <Card className="max-w-xl w-full">
    <CardHeader>
      <CardTitle className="text-2xl">Welcome to Slam book</CardTitle>
    </CardHeader>
    <CardContent className="grid gap-3">
    <Label>Your Name</Label>
    {/* ↓ stores users name */}
    <Input placeholder="Write your name" value={name} onChange={(e) => setName(e.target.value)} />
    </CardContent>
    <CardFooter className="grid gap-3">
      <Label>Write a Message-</Label>

    <Textarea placeholder="Write your message" value={message}onChange={(e) => setMessage(e.target.value)}/>
    <Button variant={"default"} onClick={() => {
      setStore([...store,{name : name, message : message}])
      
    }}>Submit</Button>

    {store.map((item) =>  (
        <div key={item.name}>
          
          <Label>{item.name}</Label>
          <Label>{item.message}</Label>
        </div>
      ) )}

    </CardFooter>
   </Card>

    </div>
  )
}
