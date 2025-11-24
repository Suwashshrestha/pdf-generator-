"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

interface ContractFormProps {
  formData: any;
  setFormData: (data: any) => void;
}

export function ContractForm({ formData, setFormData }: ContractFormProps) {
  const handleChange = (field: string, value: any) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleArrayChange = (field: string, index: number, value: string) => {
    const array = [...formData[field]];
    array[index] = value;
    setFormData({ ...formData, [field]: array });
  };

  const addArrayItem = (field: string) => {
    setFormData({ ...formData, [field]: [...formData[field], ""] });
  };

  const removeArrayItem = (field: string, index: number) => {
    const array = formData[field].filter((_: string, i: number) => i !== index);
    setFormData({ ...formData, [field]: array });
  };

  return (
    <div className="space-y-8">
      {/* Company Information Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">📋 Company Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-semibold">Company Name *</Label>
            <Input
              value={formData.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              placeholder="Your Company Name"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Company Registration No.</Label>
            <Input
              value={formData.companyRegistration}
              onChange={(e) => handleChange("companyRegistration", e.target.value)}
              placeholder="e.g., VAT/TAX No."
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Address *</Label>
            <Input
              value={formData.companyAddress}
              onChange={(e) => handleChange("companyAddress", e.target.value)}
              placeholder="Company Address"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">City, Country *</Label>
            <Input
              value={formData.companyLocation}
              onChange={(e) => handleChange("companyLocation", e.target.value)}
              placeholder="e.g., Kathmandu, Nepal"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Contact Email *</Label>
            <Input
              type="email"
              value={formData.companyEmail}
              onChange={(e) => handleChange("companyEmail", e.target.value)}
              placeholder="info@company.com"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Contact Phone *</Label>
            <Input
              value={formData.companyPhone}
              onChange={(e) => handleChange("companyPhone", e.target.value)}
              placeholder="+977-1-XXXX-XXXX"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label className="font-semibold">Website</Label>
            <Input
              value={formData.companyWebsite}
              onChange={(e) => handleChange("companyWebsite", e.target.value)}
              placeholder="https://www.company.com"
              className="border-gray-300"
            />
          </div>
        </div>
      </div>

      {/* Director/Owner Information */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">👤 Director/Owner Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-semibold">Full Name *</Label>
            <Input
              value={formData.directorName}
              onChange={(e) => handleChange("directorName", e.target.value)}
              placeholder="Director/Owner Name"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Position/Title *</Label>
            <Input
              value={formData.directorPosition}
              onChange={(e) => handleChange("directorPosition", e.target.value)}
              placeholder="e.g., Director, CEO, Founder"
              className="border-gray-300"
            />
          </div>
        </div>
      </div>

      {/* Client Information Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">🏢 Client Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-semibold">Client Company Name *</Label>
            <Input
              value={formData.clientName}
              onChange={(e) => handleChange("clientName", e.target.value)}
              placeholder="Client Company Name"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Contact Person *</Label>
            <Input
              value={formData.clientContactPerson}
              onChange={(e) => handleChange("clientContactPerson", e.target.value)}
              placeholder="Contact Person Name"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Client Address *</Label>
            <Input
              value={formData.clientAddress}
              onChange={(e) => handleChange("clientAddress", e.target.value)}
              placeholder="Client Address"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Contact Email</Label>
            <Input
              type="email"
              value={formData.clientEmail}
              onChange={(e) => handleChange("clientEmail", e.target.value)}
              placeholder="client@company.com"
              className="border-gray-300"
            />
          </div>
        </div>
      </div>

      {/* Project Information Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">📁 Project Information</h3>
        <div className="grid grid-cols-1 gap-4">
          <div className="space-y-2">
            <Label className="font-semibold">Project Name *</Label>
            <Input
              value={formData.projectName}
              onChange={(e) => handleChange("projectName", e.target.value)}
              placeholder="Enter project name"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Project Description</Label>
            <Textarea
              value={formData.projectDescription}
              onChange={(e) => handleChange("projectDescription", e.target.value)}
              placeholder="Describe the project scope and objectives"
              className="border-gray-300 h-24"
            />
          </div>
        </div>
      </div>

      {/* Deliverables Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-blue-900">🎯 Deliverables</h3>
          <button
            onClick={() => addArrayItem("deliverables")}
            className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
          >
            + Add Item
          </button>
        </div>
        <div className="space-y-3">
          {formData.deliverables.map((item: string, index: number) => (
            <div key={index} className="flex gap-2">
              <Input
                value={item}
                onChange={(e) => handleArrayChange("deliverables", index, e.target.value)}
                placeholder={`Deliverable ${index + 1}`}
                className="border-gray-300"
              />
              {formData.deliverables.length > 1 && (
                <button
                  onClick={() => removeArrayItem("deliverables", index)}
                  className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 text-sm"
                >
                  Remove
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">💰 Pricing & Payment</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label className="font-semibold">Project Cost (NPR) *</Label>
            <Input
              type="number"
              value={formData.totalCost}
              onChange={(e) => handleChange("totalCost", e.target.value)}
              placeholder="Enter amount"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">VAT Percentage (%)</Label>
            <Input
              type="number"
              value={formData.vatPercentage}
              onChange={(e) => handleChange("vatPercentage", e.target.value)}
              placeholder="13"
              className="border-gray-300"
            />
          </div>
        </div>

        {/* Payment Schedule */}
        <div className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <h4 className="font-semibold">Payment Schedule</h4>
            <button
              onClick={() => addArrayItem("paymentSchedule")}
              className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700"
            >
              + Add Milestone
            </button>
          </div>
          <div className="space-y-3">
            {formData.paymentSchedule.map((item: any, index: number) => (
              <div key={index} className="flex gap-2 items-end">
                <div className="flex-1">
                  <Input
                    value={item.description}
                    onChange={(e) => {
                      const schedule = [...formData.paymentSchedule];
                      schedule[index].description = e.target.value;
                      handleChange("paymentSchedule", schedule);
                    }}
                    placeholder="Milestone description"
                    className="border-gray-300 text-sm"
                  />
                </div>
                <div className="w-24">
                  <Input
                    type="number"
                    value={item.percentage}
                    onChange={(e) => {
                      const schedule = [...formData.paymentSchedule];
                      schedule[index].percentage = e.target.value;
                      handleChange("paymentSchedule", schedule);
                    }}
                    placeholder="%"
                    className="border-gray-300 text-sm"
                  />
                </div>
                {formData.paymentSchedule.length > 1 && (
                  <button
                    onClick={() => removeArrayItem("paymentSchedule", index)}
                    className="px-3 py-2 bg-red-100 text-red-600 rounded hover:bg-red-200 text-sm"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Checkboxes */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="includeVat"
              checked={formData.includeVat}
              onCheckedChange={(checked) => handleChange("includeVat", checked)}
            />
            <Label htmlFor="includeVat" className="font-semibold cursor-pointer">
              Include VAT in total
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="includeAMC"
              checked={formData.includeAMC}
              onCheckedChange={(checked) => handleChange("includeAMC", checked)}
            />
            <Label htmlFor="includeAMC" className="font-semibold cursor-pointer">
              Include Annual Maintenance Contract (AMC) Option
            </Label>
          </div>
        </div>
      </div>

      {/* Terms & Conditions */}
      <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-bold text-blue-900 mb-4">⚖️ Terms & Conditions</h3>
        <div className="space-y-3">
          <div className="space-y-2">
            <Label className="font-semibold">Warranty Period (Months)</Label>
            <Input
              type="number"
              value={formData.warrantyPeriod}
              onChange={(e) => handleChange("warrantyPeriod", e.target.value)}
              placeholder="e.g., 2"
              className="border-gray-300"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Maintenance Terms</Label>
            <Textarea
              value={formData.maintenanceTerms}
              onChange={(e) => handleChange("maintenanceTerms", e.target.value)}
              placeholder="e.g., Free bug fixes and maintenance for the warranty period"
              className="border-gray-300 h-20"
            />
          </div>
          <div className="space-y-2">
            <Label className="font-semibold">Additional Notes</Label>
            <Textarea
              value={formData.additionalNotes}
              onChange={(e) => handleChange("additionalNotes", e.target.value)}
              placeholder="Any additional terms or conditions"
              className="border-gray-300 h-20"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
