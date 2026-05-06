import React from "react";
import { useForm } from "react-hook-form";
import Heading from "./Heading";
import Icons from "./Icons";
import { yupResolver } from "@hookform/resolvers/yup";
import { weddingFormSchema } from "../common/Validations/PlanMyWedding";

const PlanWeddingForm = ({ onclose }) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(weddingFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      budget: "",
      weddingDate: "",
      guests: "",
      message: "",
    },
  });

  const onSubmit = (data) => {
    console.log("FORM DATA:", data);
    reset();
  };
  return (
    <section className="w-full h-full flex flex-col items-center gap-4 p-4">
      <button className="bg-black rounded-full text-white" onClick={onclose}>
        <Icons.close />
      </button>

      <h1 className="font-semibold font-heading text-3xl">
        Get Your Wedding Quote
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col items-start gap-5"
      >
        <section className="grid grid-cols-2 gap-3 sm:gap-5 w-full">
          <div className="space-y-3">
            {/* Name */}
            <div className="flex flex-col items-start gap-2 sm:gap-3 w-full">
              <label htmlFor="name" className="font-medium text-sm">
                Full Name
              </label>
              <input
                {...register("name")}
                maxLength={50}
                placeholder="Enter your full name"
                id="name"
                className={
                  "bg-pink-50 p-5 text-sm h-6 sm:h-10 w-full cursor-not-allowed outline-none"
                }
              />
              {errors.name && (
                <p className="text-xs text-red-500">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col items-start gap-2 sm:gap-3">
              <label htmlFor="email" className="font-medium text-sm">
                E-mail
              </label>
              <input
                {...register("email")}
                maxLength={50}
                placeholder="Enter your email address"
                id="email"
                className={
                  "bg-pink-50 p-5 text-sm h-6 sm:h-10 w-full cursor-not-allowed  outline-none"
                }
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            {/* Budget */}
            <div className="flex flex-col items-start gap-2 sm:gap-3">
              <label htmlFor="budget" className="font-medium text-sm">
                Budget
              </label>
              <select
                {...register("budget")}
                id="budget"
                className="bg-pink-50 px-5 text-sm h-10 w-full outline-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Select your budget
                </option>
                <option value="1-3L">₹1L – ₹3L</option>
                <option value="3-5L">₹3L – ₹5L</option>
                <option value="5-10L">₹5L – ₹10L</option>
                <option value="10-20L">₹10L – ₹20L</option>
                <option value="20L+">₹20L+</option>
              </select>
              {errors.budget && (
                <p className="text-xs text-red-500">{errors.budget.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {/* Contact Number */}
            <div className="flex flex-col items-start gap-2 sm:gap-3">
              <label
                htmlFor="phone"
                className="font-medium text-nowrap text-sm"
              >
                Phone
              </label>
              <input
                {...register("phone")}
                maxLength={10}
                placeholder="9876543210"
                id="phone"
                className={
                  "bg-pink-50 p-5 text-sm h-6 sm:h-10 w-full cursor-not-allowed  outline-none"
                }
              />
              {errors.phone && (
                <p className="text-xs text-red-500">{errors.phone.message}</p>
              )}
            </div>
            {/* Wedding Date  */}
            <div className="flex flex-col items-start gap-2 sm:gap-3">
              <label htmlFor="weddingDate" className="font-medium text-sm">
                Wedding Date
              </label>
              <input
                type="date"
                {...register("weddingDate")}
                id="weddingDate"
                className={
                  "bg-pink-50 p-5 text-sm h-6 sm:h-10 w-full cursor-not-allowed  outline-none"
                }
              />
              {errors.weddingDate && (
                <p className="text-xs text-red-500">
                  {errors.weddingDate.message}
                </p>
              )}
            </div>

            {/* No. of Guests  */}
            <div className="flex flex-col items-start gap-2 sm:gap-3">
              <label htmlFor="guests" className="font-medium text-sm">
                No. of Guests
              </label>
              <select
                {...register("guests")}
                id="guests"
                className="bg-pink-50 px-5 text-sm h-10 w-full outline-none"
                defaultValue=""
              >
                <option value="" disabled>
                  Select number of guests
                </option>
                <option value="50">Below 50</option>
                <option value="100">50 – 100</option>
                <option value="200">100 – 200</option>
                <option value="300">200 – 300</option>
                <option value="500">300+</option>
              </select>
              {errors.guests && (
                <p className="text-xs text-red-500">{errors.guests.message}</p>
              )}
            </div>
          </div>
        </section>

        {/* Message  */}
        <div className="flex flex-col items-start gap-2 sm:gap-3 w-full">
          <label htmlFor="message" className="font-medium text-sm">
            Message
          </label>
          <textarea
            {...register("message")}
            id="message"
            placeholder="Tell us about your wedding vision..."
            rows={4}
            maxLength={200}
            className="bg-pink-50 p-5 text-sm w-full cursor-not-allowed outline-none resize-none"
          />
          {errors.message && (
            <p className="text-xs text-red-500">{errors.message.message}</p>
          )}
        </div>

        <div className="flex justify-center w-full">
          <button className="bg-black px-4 py-2 flex items-center justify-center">
            <span className="gradient-text flex items-center gap-2">
              Get My Wedding Quote <Icons.arrowForward />
            </span>
          </button>
        </div>
      </form>
    </section>
  );
};

export default PlanWeddingForm;
