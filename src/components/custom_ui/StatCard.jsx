import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function StatCard({ stat }) {
    return (
        <Card className="w-full gap-2 py-5 ring-0">
            <CardHeader className="flex items-center">
                <CardTitle className="text-sm font-medium">
                    {stat.title}
                </CardTitle>
                <stat.icon size={35} className="ms-auto text-muted-foreground" />
            </CardHeader>
            <CardContent className="text-2xl font-bold">
                {stat.value.toLocaleString("en-US")}
            </CardContent>
        </Card>
    )
}
