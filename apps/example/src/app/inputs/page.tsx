"use client"

import { useState } from "react"

import { CalendarIcon } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import { Calendar } from "@workspace/ui/components/calendar"
import { Checkbox } from "@workspace/ui/components/checkbox"
import { Input } from "@workspace/ui/components/input"
import { Label } from "@workspace/ui/components/label"
import { PasswordInput } from "@workspace/ui/components/password-input"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@workspace/ui/components/popover"
import { RadioGroup, RadioGroupItem } from "@workspace/ui/components/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import { Separator } from "@workspace/ui/components/separator"
import { Switch } from "@workspace/ui/components/switch"
import { Textarea } from "@workspace/ui/components/textarea"
import { cn } from "@workspace/ui/lib/utils"

function Section({
  title,
  description,
  children,
}: {
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="rounded-lg border p-6">{children}</div>
    </div>
  )
}

export default function InputsPage() {
  const [date, setDate] = useState<Date | undefined>(undefined)
  const [switchChecked, setSwitchChecked] = useState(false)
  const [radioValue, setRadioValue] = useState("option-1")
  const [checkboxValues, setCheckboxValues] = useState({
    terms: false,
    newsletter: true,
    marketing: false,
  })

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold">Inputs</h1>
        <p className="text-muted-foreground">
          All input components: text fields, selects, checkboxes, radios, switches, and date pickers.
        </p>
      </div>

      <Separator />

      {/* Text Input */}
      <Section title="Text Input" description="Standard text input with various states.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Default</Label>
            <Input placeholder="Enter your name..." />
          </div>
          <div className="space-y-2">
            <Label>Disabled</Label>
            <Input placeholder="Cannot edit..." disabled />
          </div>
          <div className="space-y-2">
            <Label>With default value</Label>
            <Input defaultValue="John Doe" />
          </div>
          <div className="space-y-2">
            <Label>Read only</Label>
            <Input value="read-only@example.com" readOnly />
          </div>
        </div>
      </Section>

      {/* Email Input */}
      <Section title="Email Input" description="Email-type input field.">
        <div className="max-w-sm space-y-2">
          <Label>Email</Label>
          <Input type="email" placeholder="user@example.com" />
        </div>
      </Section>

      {/* Password Input */}
      <Section
        title="Password Input"
        description="Password input with visibility toggle."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Password</Label>
            <PasswordInput placeholder="Enter password..." />
          </div>
          <div className="space-y-2">
            <Label>Confirm Password</Label>
            <PasswordInput placeholder="Confirm password..." />
          </div>
        </div>
      </Section>

      {/* Textarea */}
      <Section title="Textarea" description="Multi-line text input.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Bio</Label>
            <Textarea placeholder="Tell us about yourself..." />
          </div>
          <div className="space-y-2">
            <Label>Notes (disabled)</Label>
            <Textarea
              placeholder="Not editable..."
              disabled
              defaultValue="This textarea is disabled and cannot be edited."
            />
          </div>
        </div>
      </Section>

      {/* Number Input */}
      <Section title="Number Input" description="Numeric input field.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Quantity</Label>
            <Input type="number" placeholder="0" min={0} max={100} />
          </div>
          <div className="space-y-2">
            <Label>Price ($)</Label>
            <Input type="number" placeholder="0.00" step="0.01" min={0} />
          </div>
        </div>
      </Section>

      {/* Select */}
      <Section title="Select" description="Dropdown select component.">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Role</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a role..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="manager">Manager</SelectItem>
                <SelectItem value="user">User</SelectItem>
                <SelectItem value="viewer">Viewer</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Country</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select a country..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="us">United States</SelectItem>
                <SelectItem value="uk">United Kingdom</SelectItem>
                <SelectItem value="de">Germany</SelectItem>
                <SelectItem value="fr">France</SelectItem>
                <SelectItem value="jp">Japan</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Section>

      {/* Checkbox */}
      <Section title="Checkbox" description="Checkbox for boolean selections.">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="terms"
              checked={checkboxValues.terms}
              onCheckedChange={(checked) =>
                setCheckboxValues((prev) => ({
                  ...prev,
                  terms: checked === true,
                }))
              }
            />
            <Label htmlFor="terms">Accept terms and conditions</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="newsletter"
              checked={checkboxValues.newsletter}
              onCheckedChange={(checked) =>
                setCheckboxValues((prev) => ({
                  ...prev,
                  newsletter: checked === true,
                }))
              }
            />
            <Label htmlFor="newsletter">Subscribe to newsletter</Label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="disabled" disabled />
            <Label htmlFor="disabled" className="text-muted-foreground">
              Disabled checkbox
            </Label>
          </div>
          <p className="text-sm text-muted-foreground">
            Selected: {JSON.stringify(checkboxValues)}
          </p>
        </div>
      </Section>

      {/* Radio Group */}
      <Section title="Radio Group" description="Radio group for single selection.">
        <div className="space-y-4">
          <RadioGroup value={radioValue} onValueChange={setRadioValue}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-1" id="option-1" />
              <Label htmlFor="option-1">Free Plan - $0/month</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-2" id="option-2" />
              <Label htmlFor="option-2">Pro Plan - $19/month</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="option-3" id="option-3" />
              <Label htmlFor="option-3">Enterprise Plan - $99/month</Label>
            </div>
          </RadioGroup>
          <p className="text-sm text-muted-foreground">
            Selected: {radioValue}
          </p>
        </div>
      </Section>

      {/* Switch */}
      <Section title="Switch" description="Toggle switch component.">
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label>Dark Mode</Label>
              <p className="text-sm text-muted-foreground">
                Toggle the application theme.
              </p>
            </div>
            <Switch
              checked={switchChecked}
              onCheckedChange={setSwitchChecked}
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label>Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive email notifications.
              </p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-4 opacity-60">
            <div className="space-y-0.5">
              <Label>Maintenance Mode</Label>
              <p className="text-sm text-muted-foreground">
                This setting is disabled.
              </p>
            </div>
            <Switch disabled />
          </div>
        </div>
      </Section>

      {/* Calendar / Date Picker */}
      <Section
        title="Calendar / Date Picker"
        description="Calendar component and popover-based date picker."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Inline Calendar</Label>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="w-fit rounded-md border"
            />
          </div>
          <div className="space-y-2">
            <Label>Date Picker (Popover)</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? date.toLocaleDateString() : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                />
              </PopoverContent>
            </Popover>
            {date && (
              <p className="text-sm text-muted-foreground">
                Selected: {date.toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
      </Section>
    </div>
  )
}
