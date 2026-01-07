import React from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const { register, handleSubmit } = useForm({
    defaultValues: {
      gstin: "",
      currency: "INR (₹)",
      registrationNumber: "",
      invoicePrefix: "",
      sendReminders: "yes",
      smsSender: "",
      emailSender: "",
    },
  });

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="settings-form">
      {/* Billing and Finance Setting */}
      <div className="card">
        <h3>Billing and Finance Setting</h3>

        <div className="grid">
          <div className="form-control">
            <label>GSTIN</label>
            <input {...register("gstin")} />
          </div>

          <div className="form-control">
            <label>Default Currency</label>
            <input {...register("currency")} disabled />
          </div>

          <div className="form-control">
            <label>Registration Number</label>
            <input {...register("registrationNumber")} />
          </div>

          <div className="form-control">
            <label>Invoice Prefix</label>
            <input {...register("invoicePrefix")} />
          </div>
        </div>
      </div>

      {/* Communication Setting */}
      <div className="card">
        <h3>Communication Setting</h3>

        <div className="form-control">
          <label>Send Appointment Reminders to Patients</label>
          <div className="radio-group">
            <label>
              <input type="radio" value="yes" {...register("sendReminders")} />
              Yes
            </label>

            <label>
              <input type="radio" value="no" {...register("sendReminders")} />
              No
            </label>
          </div>
        </div>

        <div className="grid">
          <div className="form-control">
            <label>Default SMS Sender Name</label>
            <input {...register("smsSender")} />
          </div>

          <div className="form-control">
            <label>Default Email Sender Address</label>
            <input type="email" {...register("emailSender")} />
          </div>
        </div>
      </div>

      <button className="btn">Save</button>
    </form>
  );
}

