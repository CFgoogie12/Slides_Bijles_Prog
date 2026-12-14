import { Slide } from "@revealjs/react";
import { Stack } from "@mui/material";
import { CodeBlock } from "../components/codeblock/CodeBlock.tsx";
import ThumbDownAltIcon from "@mui/icons-material/ThumbDownAlt";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";

export function KISSSlide() {
    return (
        <Slide>
            <h3>KISS</h3>
            <h5>"Keep It Simple & Stupid"</h5>
            <Stack sx={{ width: "100%", gap: "0.5em" }}>
                <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", alignItems: "center", gap: "0.75em" }}
                >
                    <div className="fragment fade-left" style={{ flex: 1, minWidth: 0 }}>
                        <CodeBlock
                            showCopy={false}
                            code={
                                "FUNCTION getDiscount(user):\n" +
                                "    RETURN user.isVip ? (user.orders > 10 ? 0.2 : 0.1) : (user.isNew ? 0.05 : 0)"
                            }
                        />
                    </div>
                    <div className="fragment fade-left" style={{ flexShrink: 0 }}>
                        <ThumbDownAltIcon fontSize="large" />
                    </div>
                </Stack>

                <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", alignItems: "center", gap: "0.75em" }}
                >
                    <div className="fragment fade-left" style={{ flex: 1, minWidth: 0 }}>
                        <CodeBlock
                            showCopy={false}
                            code={
                                "FUNCTION getDiscount(user):\n" +
                                "  if user.isVip:\n" +
                                "    if user.orders > 10: \n" +
                                "      return 0.2\n" +
                                "    else\n" +
                                "      return 0.1\n" +
                                "  if user.isNew:\n" +
                                "    return 0.5\n" +
                                "  return 0.0"
                            }
                        />
                    </div>
                    <div className="fragment fade-left" style={{ flexShrink: 0 }}>
                        <ThumbUpAltIcon fontSize="large" />
                    </div>
                </Stack>
            </Stack>
        </Slide>
    );
}