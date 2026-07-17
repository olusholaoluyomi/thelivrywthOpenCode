import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AlertTriangle,
  BellRing,
  Bike,
  CheckCircle2,
  ChevronRight,
  Lock,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ConfirmPay() {
  const navigate = useNavigate();
  const [topUpAmount, setTopUpAmount] = useState("25.00");
  return (
    <div className="bg-neutral-950 text-neutral-50 w-full overflow-visible">
      <div className="min-h-screen bg-cyan-400/12 text-neutral-50 w-full">
        <div className="min-h-screen max-w-[1920px] flex mx-auto flex-col w-full">
          <div className="backdrop-blur-xl bg-neutral-950/80 border-white/70 border-t-0 border-r-0 border-b-1 border-l-0 border-solid">
            <div className="flex px-4 md:px-6 justify-between items-center h-16">
              <div className="flex items-center gap-3">
                <div className="size-10 shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_0_24px_rgba(34,211,238,0.12)] rounded-full bg-neutral-900 text-neutral-200 border-white/10 border-1 border-solid flex justify-center items-center">
                  <Sparkles className="size-4" />
                </div>
                <div className="leading-none">
                  <div className="font-semibold text-sm leading-5 tracking-tight">Livry</div>
                  <div className="hidden sm:inline uppercase text-[#a1a1a1] text-[10px] tracking-[5.6px]">Community Network</div>
                </div>
              </div>
              <div className="hidden md:flex justify-center items-center gap-8">
                <Link to="/" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Platform</Link>
                <Link to="/request" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Modes</Link>
                <Link to="/dashboard" className="font-semibold text-neutral-50 text-sm leading-5 hover:text-white no-underline">Network</Link>
                <Link to="/tracking" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Story</Link>
                <Link to="/bidding" className="text-[#a1a1a1] text-sm leading-5 hover:text-neutral-50 no-underline">Cities</Link>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <div className="rounded-full bg-neutral-900 border-white/10 border-1 border-solid flex px-3 py-2 items-center gap-2">
                  <div className="size-7 font-medium rounded-full bg-neutral-800 text-neutral-50 text-xs leading-4 flex justify-center items-center">AR</div>
                  <div className="font-medium text-sm leading-5">Ari</div>
                </div>
                <Link to="/dashboard" className="no-underline">
                  <Button className="font-medium rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 py-2 cursor-pointer">
                    <Send className="size-4 mr-2" />
                    My deliveries
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          <div className="flex px-3 md:px-4 py-4 md:py-8 justify-center items-center flex-1">
            <div className="max-w-[920px] w-full">
              <div className="backdrop-blur-xl shadow-[0_24px_80px_rgba(0,0,0,0.45)] rounded-[28px] bg-neutral-900/90 border-white/10 border-1 border-solid p-4 md:p-6">
                <div className="flex flex-col gap-8">
                  <div className="space-y-3 text-center">
                    <div className="inline-flex uppercase rounded-full bg-neutral-950/40 text-[#a1a1a1] text-[11px] tracking-[5.6px] border-white/10 border-1 border-solid px-4 py-2 self-center items-center gap-2">
                      <Lock className="size-3.5 text-cyan-400" />
                      Confirm &amp; Pay
                    </div>
                    <div className="space-y-2">
                      <h1 className="font-semibold text-xl md:text-3xl leading-tight md:leading-9 tracking-tight">Confirm your payment</h1>
                      <p className="max-w-2xl text-[#a1a1a1] text-sm leading-6 mx-auto">
                        Review the accepted bid, top up your wallet if needed, and place the payment into escrow.
                      </p>
                    </div>
                  </div>
                  <div className="grid gap-6">
                    <Card className="shadow-none rounded-3xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 md:p-6 gap-4 md:gap-6">
                      <CardHeader className="p-0 gap-2">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Order summary</div>
                            <CardTitle className="text-xl md:text-2xl leading-7 md:leading-8 mt-2">Pickup to drop-off locked</CardTitle>
                          </div>
                          <Badge className="rounded-full bg-emerald-500/10 text-emerald-300 border-emerald-500/30 border-1 border-solid px-3 py-1" variant="secondary">Accepted bid</Badge>
                        </div>
                        <CardDescription className="text-[#a1a1a1] text-sm leading-5">
                          12 Mercer St, SoHo, New York → 88 Kent Ave, Williamsburg, Brooklyn
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 gap-4">
                        <div className="grid rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-solid p-4 gap-3">
                          <div className="flex justify-between items-center gap-4">
                            <div>
                              <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Selected courier</div>
                              <div className="font-medium text-base leading-6 mt-1">Maya Chen · Bike · 4 min away</div>
                            </div>
                            <div className="size-11 rounded-full bg-neutral-800 text-neutral-50 border-white/10 border-1 border-solid flex justify-center items-center">
                              <Bike className="size-5" />
                            </div>
                          </div>
                          <div className="rounded-xl bg-neutral-950/40 border-white/10 border-1 border-solid flex px-4 py-3 justify-between items-center">
                            <div>
                              <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Accepted bid price</div>
                              <div className="font-semibold text-neutral-200 text-xl md:text-2xl leading-7 md:leading-8 mt-1">$18.40</div>
                            </div>
                            <div className="text-right">
                              <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Status</div>
                              <div className="font-medium text-emerald-300 text-sm leading-5 mt-1">Ready to charge</div>
                            </div>
                          </div>
                        </div>
                        <div className="grid rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-solid p-3 md:p-4 gap-3 md:gap-4">
                          <div className="flex justify-between items-center">
                            <div>
                              <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Wallet balance</div>
                              <div className="font-semibold text-amber-300 text-2xl md:text-3xl leading-8 md:leading-9 mt-1">$12.50 available</div>
                            </div>
                            <Badge className="rounded-full bg-amber-500/10 text-amber-200 border-amber-500/30 border-0 border-solid px-3 py-1" variant="outline">Insufficient</Badge>
                          </div>
                          <div className="rounded-xl bg-amber-500/10 text-amber-100 text-sm leading-6 border-amber-500/20 border-1 border-solid p-4">
                            <div className="flex items-start gap-3">
                              <AlertTriangle className="size-4 shrink-0 text-amber-300 mt-0.5" />
                              <div>
                                <div className="font-medium">Insufficient balance to cover this delivery</div>
                                <div className="text-amber-100/80">Add funds to continue. The payment will be held securely in escrow after confirmation.</div>
                              </div>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Button onClick={() => alert("Funds added!")} className="font-medium rounded-full bg-neutral-200 text-neutral-900 text-sm leading-5 px-4 py-2 cursor-pointer">
                              <Plus className="size-4 mr-2" />
                              Add funds
                            </Button>
                            <Button onClick={() => alert("Opening wallet top-up...")} className="font-medium rounded-full bg-neutral-950/40 text-neutral-50 text-sm leading-5 border-white/10 border-0 border-solid px-4 py-2 cursor-pointer" variant="outline">
                              <Wallet className="size-4 mr-2" />
                              Top up wallet
                            </Button>
                          </div>
                          <div className="grid rounded-2xl bg-neutral-950/40 border-white/10 border-1 border-solid p-3 md:p-4 gap-3">
                            <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Top up amount</div>
                            <div className="flex flex-wrap gap-2">
                              <Button onClick={() => setTopUpAmount("10.00")} className="rounded-full bg-neutral-900 text-sm leading-5 border-white/10 border-0 border-solid px-4 py-2 cursor-pointer" variant="outline">$10</Button>
                              <Button onClick={() => setTopUpAmount("25.00")} className="rounded-full bg-neutral-900 text-sm leading-5 border-white/10 border-0 border-solid px-4 py-2 cursor-pointer" variant="outline">$25</Button>
                              <Button onClick={() => setTopUpAmount("50.00")} className="rounded-full bg-neutral-900 text-sm leading-5 border-white/10 border-0 border-solid px-4 py-2 cursor-pointer" variant="outline">$50</Button>
                            </div>
                            <div className="grid gap-2">
                              <Input className="rounded-2xl bg-neutral-900 text-neutral-50 text-base leading-6 border-white/10 border-0 border-solid px-4 h-12" value={`$${topUpAmount}`} onChange={(e) => setTopUpAmount(e.target.value.replace("$", ""))} />
                              <Button onClick={() => alert(`Added $${topUpAmount} to wallet!`)} className="font-medium rounded-2xl bg-neutral-200 text-neutral-900 text-sm leading-5 px-5 h-12 cursor-pointer">Confirm top up</Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="shadow-none rounded-3xl bg-neutral-950/40 border-white/10 border-0 border-solid p-4 md:p-6 gap-4 md:gap-6">
                      <CardHeader className="p-0 gap-2">
                        <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[5.6px]">Escrow &amp; confirmation</div>
                        <CardTitle className="text-xl md:text-2xl leading-7 md:leading-8">Funds available</CardTitle>
                        <CardDescription className="text-[#a1a1a1] text-sm leading-5">
                          Once topped up, your payment is secured until delivery completion.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="p-0 gap-4">
                        <div className="rounded-2xl bg-emerald-500/10 border-emerald-500/20 border-1 border-solid p-4">
                          <div className="flex items-start gap-3">
                            <CheckCircle2 className="size-5 text-emerald-300 mt-0.5" />
                            <div>
                              <div className="font-medium text-emerald-100">Funds available</div>
                              <div className="text-emerald-100/80 text-sm leading-6">Your wallet balance covers the accepted bid and the payment can be placed into escrow.</div>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-2xl bg-neutral-900/60 border-white/10 border-1 border-solid p-4">
                          <div className="flex items-start gap-3">
                            <ShieldCheck className="size-5 text-cyan-300 mt-0.5" />
                            <div>
                              <div className="font-medium">Escrow protection</div>
                              <div className="text-[#a1a1a1] text-sm leading-6 mt-1">Your payment will be held securely in escrow until delivery is completed and confirmed.</div>
                            </div>
                          </div>
                        </div>
                        <div className="grid rounded-2xl bg-neutral-950/40 border-white/10 border-1 border-solid p-4 gap-3">
                          <div className="flex justify-between items-center">
                            <div className="uppercase text-[#a1a1a1] text-xs leading-4 tracking-[4.8px]">Payment status</div>
                            <Badge className="rounded-full bg-cyan-500/10 text-cyan-300 border-cyan-500/30 border-1 border-solid px-3 py-1" variant="secondary">Ready</Badge>
                          </div>
                          <div className="rounded-xl bg-neutral-900/60 border-white/10 border-1 border-solid flex px-4 py-3 justify-between items-center">
                            <div className="flex items-center gap-3">
                              <div className="size-9 rounded-full bg-neutral-800 text-neutral-50 flex justify-center items-center">
                                <Lock className="size-4" />
                              </div>
                              <div>
                                <div className="font-medium text-sm leading-5">Escrow enabled</div>
                                <div className="text-[#a1a1a1] text-xs leading-4">Courier will be notified after payment</div>
                              </div>
                            </div>
                            <ChevronRight className="size-4 text-[#a1a1a1]" />
                          </div>
                        </div>
                      </CardContent>
                      <CardFooter className="p-0 gap-3">
                        <Button onClick={() => navigate("/booked")} className="font-semibold shadow-[0_0_0_1px_rgba(34,211,238,0.15),0_0_30px_rgba(34,211,238,0.18)] rounded-2xl bg-neutral-200 text-neutral-900 text-sm leading-5 px-5 w-full h-12 cursor-pointer">
                          <BellRing className="size-4 mr-2" />
                          Confirm payment &amp; notify courier
                        </Button>
                      </CardFooter>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
