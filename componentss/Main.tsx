"use client";
import { useState } from "react";
import { Inconsolata } from "next/font/google";
import { useForm } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { IoAlertCircleOutline } from "react-icons/io5";

interface FormData {
  name: string;
  email: string;
  github: string;
  picture: FileList;
}

const inconsolata = Inconsolata({
  variable: "--font-inconsolata",
  subsets: ["latin"],
});

const Main = () => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData | null>(null);
  const [showTicket, setShowTicket] = useState(false);
  const inputDetails = [
    {
      id: "name" as const,
      label: "Full Name",
      placeholder: "John Doe",
      type: "text" as const,
    },
    {
      id: "email" as const,
      label: "Email Address",
      placeholder: "example@gmail.com",
      type: "email" as const,
    },
    {
      id: "github" as const,
      label: "GitHub Username",
      placeholder: "@yourusername",
      type: "text" as const,
    },
  ];

  const {
    register,
    handleSubmit,
    // watch,
    formState: { errors },
  } = useForm<FormData>();

  // const pictureFile = watch("picture");

  const onSubmit = handleSubmit((data) => {
    console.log(data);
    console.log("Image File", data.picture[0]);
    setFormData(data);
    setShowTicket(true);
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  if (showTicket && formData)
    return (
      <section className="py-7 relative">
        <div
          className={`mx-auto max-w-6xl px-3 md:px-5 flex flex-col justify-center items-center text-center ${inconsolata.className}`}
        >
          <h1 className="capitalize bg-gradient to-r from- hsl(7, 86%, 67%) to- hsl(0, 0%, 100%) text-white font-bold text-3xl md:text-5xl max-w-2xl text-center mb-5">
            Congrats,{" "}
            <span className="bg-gradient to-r from- hsl(7, 86%, 67%) to- hsl(0, 0%, 100%)">
              {formData.name}! Your Ticket is Ready.
            </span>
          </h1>
          <p className="text-white text-lg max-w-md mb-8">
            We&apos;ve emailed your ticket to{" "}
            <span className="text-[hsl(7, 86%, 67%)]">{formData.email}</span>{" "}
            and will send updates in the run up to the event.
          </p>
        </div>
        {/* ticket */}
        <div className="relative w-full max-w-md mx-auto">
          <Image
            src="/images/pattern-ticket.svg"
            alt="ticket"
            width={400}
            height={400}
            className="w-full"
          />
          {/* content */}
          <div className="absolute inset-0">
            <div>
              {/* logo */}
              <div className="grid grid-cols-1 gap-6 px-3 py-5">
                {/* img */}
                <div>
                  <Image
                    src="/images/logo-full.svg"
                    alt="logo"
                    width={250}
                    height={250}
                  />
                </div>
                {/* imggg */}
                <div className="flex gap-2">
                  {previewUrl && (
                    <Image
                      src={previewUrl}
                      alt="preview"
                      width={50}
                      height={50}
                      className="rounded-lg"
                    />
                  )}
                  <div className="">
                    <p className="text-lg">{formData.name}</p>
                    <div className="flex gap-3">
                      <Image
                        src="/images/icon-github.svg"
                        alt="github"
                        width={20}
                        height={20}
                      />
                      <p className="text-xs">{formData.github}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );

  return (
    <section className="py-7 relative">
      <div
        className={`mx-auto max-w-6xl px-3 md:px-5 flex flex-col justify-center items-center text-center ${inconsolata.className}`}
      >
        {/* reg form view */}
        <h1 className="capitalize text-white font-bold text-3xl md:text-5xl max-w-2xl text-center mb-5">
          Your journey to coding conf 2025 starts here!
        </h1>
        <p className="text-white text-lg">
          Secure your spot at next year&apos;s biggest coding conference.
        </p>
      </div>

      {/* form details */}
      <div className=" py-10 flex flex-col items-start justify-center ">
        <form onSubmit={onSubmit} className="mx-auto max-w-7xl">
          {/* avatar upload */}
          <div className={`${inconsolata.className} text-gray-100 `}>
            <Label htmlFor="picture" className="text-md mb-3">
              Upload Avatar
            </Label>
            <Label
              htmlFor="picture"
              className="block border-2 border-dashed border-gray-300 rounded-lg px-10 md:px-20 py-5 text-center cursor-pointer mb-3 bg-[hsl(245, 15%, 58%)]"
            >
              <div className="border rounded-lg w-16 p-2 mb-5 bg-[hsl(245, 15%, 58%)] mx-auto">
                <Image
                  src="/images/icon-upload.svg"
                  alt="upload"
                  width={40}
                  height={50}
                  className="mx-auto bg-[hsl(245, 15%, 58%)]"
                />
              </div>
              <p className="text-gray-100 text-md">
                Drag and drop or click to upload
              </p>
              <Input
                id="picture"
                type="file"
                accept="image/jpg,image/png"
                {...register("picture", {
                  required: `Picture is required.`,
                  validate: {
                    fileSize: (files) =>
                      files[0]?.size > 500000 || "File must be less than 500KB",
                    fileType: (files) =>
                      ["image/jpg", "image/png"].includes(files[0]?.type) ||
                      "Only JPG or PNG files are allowed",
                  },
                })}
                onChange={(e) => {
                  register("picture").onChange(e);
                  handleImageChange(e);
                }}
                hidden
                // onChange={(e) => {
                //   register("picture").onChange(e); // Keep react-hook-form working
                //   handleImageChange(e); // Add preview functionality
                // }}
              />
            </Label>

            {previewUrl && (
              <div className="mb-4 flex justify-center">
                <Image
                  src={previewUrl}
                  alt="Preview"
                  width={100}
                  height={100}
                  className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
                />
              </div>
            )}
            {/* {previewUrl && (
              <div className="mb-4 flex justify-center">
                <Image
                  src={previewUrl}
                  alt="Preview"
                  className="w-32 h-32 object-cover rounded-lg border-2 border-gray-300"
                />
              </div>
            )} */}
            {errors.picture && (
              <p className="text-red-500 text-sm mb-2">
                {errors.picture.message}
              </p>
            )}

            <div className="flex gap-2 mb-4">
              <IoAlertCircleOutline className="w-5 h-5" />
              <span className="text-xs">
                Upload your photo (JPG or PNG, max size: 500KB)
              </span>
            </div>
          </div>

          {/* input */}
          <div>
            {inputDetails.map((item, idx) => (
              <div key={idx} className="text-gray-100">
                <Label className="text-white mb-3">{item.label}</Label>
                <Input
                  placeholder={item.placeholder}
                  type={item.type}
                  {...register(item.id, {
                    required: `${item.label} is required`,
                  })}
                  className="mb-5 text-[hsl(245, 15%, 58%)]"
                />
                {errors[item.id] && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors[item.id]?.message}
                  </p>
                )}
              </div>
            ))}
            <Button className="w-full bg-[#E66B5C] hover:bg-gray-500 font-bold text-[hsl(248, 70%, 10%)] hover:text-white cursor-pointer">
              Generate My Ticket
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Main;
