"use client";

import {
  Sidebar as AppSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { CircleGaugeIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { collections } from "@/lib/constants";
import { useParams, usePathname } from "next/navigation";

export default function Sidebar() {
  const params = useParams<{ collectionName: string }>();
  const pathname = usePathname();

  return (
    <AppSidebar>
      <SidebarHeader className="pt-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="h-10">
              <div>
                <Image
                  alt="Blogger"
                  width={25}
                  height={25}
                  src="/blogger.png"
                />
                <span className="text-2xl font-semibold select-none">
                  Blogger
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent className="flex flex-col gap-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <Link href={"/"}>
                  <SidebarMenuButton
                    isActive={Boolean(pathname === "/")}
                    tooltip={"dashboard"}
                  >
                    <CircleGaugeIcon />
                    <span className="font-medium">Dashboard</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Collections</SidebarGroupLabel>
          <SidebarMenu>
            {collections.map((item) => (
              <SidebarMenuItem key={item.id}>
                <SidebarMenuButton
                  asChild
                  isActive={Boolean(params.collectionName === item.name)}
                >
                  <Link href={`/${item.name}`}>
                    {/* <item.icon /> */}
                    <span>{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </AppSidebar>
  );
}
