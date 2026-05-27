"use client"

import { useState } from "react"
import { useTranslations } from "next-intl"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Checkbox } from "@/components/ui/checkbox"
import { User, Briefcase, CreditCard, FileText } from "lucide-react"

interface AddEmployeeDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AddEmployeeDialog({ open, onOpenChange }: AddEmployeeDialogProps) {
  const t = useTranslations("employees.addDialog")
  const [activeTab, setActiveTab] = useState("personal")
  const [isSaudi, setIsSaudi] = useState(true)
  
  const locale = typeof window !== 'undefined' ? document.documentElement.lang : 'ar'
  const isArabic = locale === 'ar'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="personal" className="gap-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">{t("tabs.personal")}</span>
              </TabsTrigger>
              <TabsTrigger value="employment" className="gap-2">
                <Briefcase className="h-4 w-4" />
                <span className="hidden sm:inline">{t("tabs.employment")}</span>
              </TabsTrigger>
              <TabsTrigger value="financial" className="gap-2">
                <CreditCard className="h-4 w-4" />
                <span className="hidden sm:inline">{t("tabs.financial")}</span>
              </TabsTrigger>
              <TabsTrigger value="documents" className="gap-2">
                <FileText className="h-4 w-4" />
                <span className="hidden sm:inline">{t("tabs.documents")}</span>
              </TabsTrigger>
            </TabsList>

            <ScrollArea className="h-[400px] mt-4 pe-4">
              {/* Personal Info Tab */}
              <TabsContent value="personal" className="space-y-4 mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstNameAr">{t("fields.firstNameAr")}</Label>
                    <Input id="firstNameAr" placeholder={t("placeholders.firstNameAr")} dir="rtl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastNameAr">{t("fields.lastNameAr")}</Label>
                    <Input id="lastNameAr" placeholder={t("placeholders.lastNameAr")} dir="rtl" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="firstNameEn">{t("fields.firstNameEn")}</Label>
                    <Input id="firstNameEn" placeholder={t("placeholders.firstNameEn")} dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastNameEn">{t("fields.lastNameEn")}</Label>
                    <Input id="lastNameEn" placeholder={t("placeholders.lastNameEn")} dir="ltr" />
                  </div>
                </div>

                <div className="flex items-center gap-2 p-4 rounded-lg bg-muted">
                  <Checkbox 
                    id="isSaudi" 
                    checked={isSaudi} 
                    onCheckedChange={(checked) => setIsSaudi(checked as boolean)}
                  />
                  <Label htmlFor="isSaudi" className="cursor-pointer">
                    {t("fields.isSaudi")}
                  </Label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nationalId">
                      {isSaudi ? t("fields.nationalId") : t("fields.iqamaNumber")}
                    </Label>
                    <Input 
                      id="nationalId" 
                      placeholder={isSaudi ? t("placeholders.nationalId") : t("placeholders.iqamaNumber")} 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="passportNumber">{t("fields.passportNumber")}</Label>
                    <Input id="passportNumber" placeholder={t("placeholders.passportNumber")} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthDate">{t("fields.birthDate")}</Label>
                    <Input id="birthDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">{t("fields.gender")}</Label>
                    <Select>
                      <SelectTrigger id="gender">
                        <SelectValue placeholder={t("placeholders.gender")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">{isArabic ? "ذكر" : "Male"}</SelectItem>
                        <SelectItem value="female">{isArabic ? "أنثى" : "Female"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maritalStatus">{t("fields.maritalStatus")}</Label>
                    <Select>
                      <SelectTrigger id="maritalStatus">
                        <SelectValue placeholder={t("placeholders.maritalStatus")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single">{isArabic ? "أعزب" : "Single"}</SelectItem>
                        <SelectItem value="married">{isArabic ? "متزوج" : "Married"}</SelectItem>
                        <SelectItem value="divorced">{isArabic ? "مطلق" : "Divorced"}</SelectItem>
                        <SelectItem value="widowed">{isArabic ? "أرمل" : "Widowed"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="nationality">{t("fields.nationality")}</Label>
                    <Select disabled={isSaudi} defaultValue={isSaudi ? "saudi" : undefined}>
                      <SelectTrigger id="nationality">
                        <SelectValue placeholder={t("placeholders.nationality")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="saudi">{isArabic ? "سعودي" : "Saudi"}</SelectItem>
                        <SelectItem value="egyptian">{isArabic ? "مصري" : "Egyptian"}</SelectItem>
                        <SelectItem value="jordanian">{isArabic ? "أردني" : "Jordanian"}</SelectItem>
                        <SelectItem value="syrian">{isArabic ? "سوري" : "Syrian"}</SelectItem>
                        <SelectItem value="indian">{isArabic ? "هندي" : "Indian"}</SelectItem>
                        <SelectItem value="pakistani">{isArabic ? "باكستاني" : "Pakistani"}</SelectItem>
                        <SelectItem value="filipino">{isArabic ? "فلبيني" : "Filipino"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">{t("fields.email")}</Label>
                    <Input id="email" type="email" placeholder={t("placeholders.email")} dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{t("fields.phone")}</Label>
                    <Input id="phone" type="tel" placeholder={t("placeholders.phone")} dir="ltr" />
                  </div>
                </div>
              </TabsContent>

              {/* Employment Tab */}
              <TabsContent value="employment" className="space-y-4 mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="employeeNumber">{t("fields.employeeNumber")}</Label>
                    <Input id="employeeNumber" placeholder={t("placeholders.employeeNumber")} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hireDate">{t("fields.hireDate")}</Label>
                    <Input id="hireDate" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="department">{t("fields.department")}</Label>
                    <Select>
                      <SelectTrigger id="department">
                        <SelectValue placeholder={t("placeholders.department")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="it">{isArabic ? "تقنية المعلومات" : "IT"}</SelectItem>
                        <SelectItem value="hr">{isArabic ? "الموارد البشرية" : "Human Resources"}</SelectItem>
                        <SelectItem value="sales">{isArabic ? "المبيعات" : "Sales"}</SelectItem>
                        <SelectItem value="accounting">{isArabic ? "المحاسبة" : "Accounting"}</SelectItem>
                        <SelectItem value="marketing">{isArabic ? "التسويق" : "Marketing"}</SelectItem>
                        <SelectItem value="operations">{isArabic ? "العمليات" : "Operations"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">{t("fields.position")}</Label>
                    <Select>
                      <SelectTrigger id="position">
                        <SelectValue placeholder={t("placeholders.position")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="manager">{isArabic ? "مدير" : "Manager"}</SelectItem>
                        <SelectItem value="supervisor">{isArabic ? "مشرف" : "Supervisor"}</SelectItem>
                        <SelectItem value="senior">{isArabic ? "أخصائي أول" : "Senior Specialist"}</SelectItem>
                        <SelectItem value="specialist">{isArabic ? "أخصائي" : "Specialist"}</SelectItem>
                        <SelectItem value="junior">{isArabic ? "مبتدئ" : "Junior"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contractType">{t("fields.contractType")}</Label>
                    <Select>
                      <SelectTrigger id="contractType">
                        <SelectValue placeholder={t("placeholders.contractType")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="permanent">{isArabic ? "دائم" : "Permanent"}</SelectItem>
                        <SelectItem value="temporary">{isArabic ? "مؤقت" : "Temporary"}</SelectItem>
                        <SelectItem value="contract">{isArabic ? "تعاقدي" : "Contract"}</SelectItem>
                        <SelectItem value="part_time">{isArabic ? "دوام جزئي" : "Part-time"}</SelectItem>
                        <SelectItem value="probation">{isArabic ? "فترة تجربة" : "Probation"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="manager">{t("fields.manager")}</Label>
                    <Select>
                      <SelectTrigger id="manager">
                        <SelectValue placeholder={t("placeholders.manager")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">{isArabic ? "أحمد الغامدي" : "Ahmed Al-Ghamdi"}</SelectItem>
                        <SelectItem value="2">{isArabic ? "سارة العتيبي" : "Sara Al-Otaibi"}</SelectItem>
                        <SelectItem value="3">{isArabic ? "محمد أحمد" : "Mohammed Ahmed"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contractStart">{t("fields.contractStart")}</Label>
                    <Input id="contractStart" type="date" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contractEnd">{t("fields.contractEnd")}</Label>
                    <Input id="contractEnd" type="date" />
                  </div>
                </div>
              </TabsContent>

              {/* Financial Tab */}
              <TabsContent value="financial" className="space-y-4 mt-0">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="basicSalary">{t("fields.basicSalary")}</Label>
                    <Input id="basicSalary" type="number" placeholder="0.00" dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="housingAllowance">{t("fields.housingAllowance")}</Label>
                    <Input id="housingAllowance" type="number" placeholder="0.00" dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="transportAllowance">{t("fields.transportAllowance")}</Label>
                    <Input id="transportAllowance" type="number" placeholder="0.00" dir="ltr" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="otherAllowances">{t("fields.otherAllowances")}</Label>
                    <Input id="otherAllowances" type="number" placeholder="0.00" dir="ltr" />
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-muted space-y-2">
                  <p className="font-medium">{t("bankDetails")}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bankName">{t("fields.bankName")}</Label>
                    <Select>
                      <SelectTrigger id="bankName">
                        <SelectValue placeholder={t("placeholders.bankName")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rajhi">{isArabic ? "بنك الراجحي" : "Al Rajhi Bank"}</SelectItem>
                        <SelectItem value="ncb">{isArabic ? "البنك الأهلي" : "NCB"}</SelectItem>
                        <SelectItem value="sab">{isArabic ? "البنك السعودي البريطاني" : "SABB"}</SelectItem>
                        <SelectItem value="riyad">{isArabic ? "بنك الرياض" : "Riyad Bank"}</SelectItem>
                        <SelectItem value="anb">{isArabic ? "البنك العربي" : "ANB"}</SelectItem>
                        <SelectItem value="albilad">{isArabic ? "بنك البلاد" : "Bank AlBilad"}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="accountNumber">{t("fields.accountNumber")}</Label>
                    <Input id="accountNumber" placeholder={t("placeholders.accountNumber")} dir="ltr" />
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="iban">{t("fields.iban")}</Label>
                    <Input id="iban" placeholder="SA00 0000 0000 0000 0000 0000" dir="ltr" />
                  </div>
                </div>
              </TabsContent>

              {/* Documents Tab */}
              <TabsContent value="documents" className="space-y-4 mt-0">
                <div className="p-4 rounded-lg border border-dashed border-muted-foreground/50 text-center">
                  <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">{t("uploadDocuments")}</p>
                  <Button variant="outline" className="mt-2">
                    {t("selectFiles")}
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>{isSaudi ? t("documents.nationalId") : t("documents.iqama")}</Label>
                      <Input type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>
                    <div className="space-y-2">
                      <Label>{t("documents.passport")}</Label>
                      <Input type="file" accept=".pdf,.jpg,.jpeg,.png" />
                    </div>
                    <div className="space-y-2">
                      <Label>{t("documents.photo")}</Label>
                      <Input type="file" accept=".jpg,.jpeg,.png" />
                    </div>
                    <div className="space-y-2">
                      <Label>{t("documents.contract")}</Label>
                      <Input type="file" accept=".pdf" />
                    </div>
                  </div>
                </div>
              </TabsContent>
            </ScrollArea>
          </Tabs>

          <DialogFooter className="mt-6">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t("cancel")}
            </Button>
            <Button type="submit">{t("save")}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
