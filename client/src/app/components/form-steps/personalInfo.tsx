"use client"

import React from 'react';
import { useFormContext } from "react-hook-form"
import { Input } from "@/components/ui/input"
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form"



const PersonalInfo = () => {
  const {
    control,
    formState: { errors },
  } = useFormContext

  return (
    <div className='space-y-6'>
      <div className='text-x1 font-semibold'>
        Personal Information
      </div>

      <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
        <FormField 
            control={control}
            name='firstName'
            render={({ field }) => (
                <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                        <Input 
                            placeholder='John' {...field}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField 
            control={control}
            name='lastName'
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                        <Input 
                            placeholder='Doe' {...field}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField 
            control={control}
            name='dateOfBirth'
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Date of Birth</FormLabel>
                    <FormControl>
                        <Input 
                            type='date' {...field}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField 
            control={control}
            name='ssn'
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Social Security Number</FormLabel>
                    <FormControl>
                        <Input 
                            placeholder='XXX-XX-XXXX' 
                            {...field}
                            onChange={(e) => {
                                // Format SSN as XXX-XX-XXXX.
                                const value = e.target.value.replace(/[^\d]/g, "")
                                const formatted = value.length > 0 ? value.match(/.{1,3}/g)?.join("-") : ""
                                field.onChange(formatted)
                            }}
                            maxLength={11}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField 
            control={control}
            name='email'
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                        <Input 
                            type='email'
                            placeholder='john.doe@example.com' 
                            {...field}
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField 
            control={control}
            name='phone'
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                        <Input 
                            placeholder='(555) 123-4567' 
                            {...field}
                            onChange={(e) => {
                                // Format phone number.
                                const value = e.target.value.replace(/[^\d]/g, "")
                                let formatted = ""
                                if (value.length > 0) {
                                    formatted = value.length > 6 ? `(${value.slice(0,3)}) ${value.slice(3,6)}-${value.slice(6,10)}` : `${value}`
                                }
                                field.onChange(formatted)
                            }}
                            maxLength={14}
                          
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
        />
      </div>

      <div className='space-y-4'>
            <FormField 
                control={control}
                name='address'
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Street Address</FormLabel>
                        <FormControl>
                            <Input 
                                placeholder='123 Main Street' 
                                {...field}
                            />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                )}
            />

            <div className='grid grid-cols-1 gap-6 sm:grid-cols-3'>
                <FormField 
                    control={control}
                    name='city'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>City</FormLabel>
                            <FormControl>
                                <Input 
                                    placeholder='Anytown' 
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField 
                    control={control}
                    name='state'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>State</FormLabel>
                            <FormControl>
                                <Input 
                                    placeholder='CA'
                                    maxLength={2} 
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField 
                    control={control}
                    name='zipCaode'
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Zipcode</FormLabel>
                            <FormControl>
                                <Input 
                                    placeholder='12345'
                                    maxLength={5} 
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </div>
        </div>
    </div>
  )
}

export default PersonalInfo
