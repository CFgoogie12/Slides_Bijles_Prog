import { Slide } from "@revealjs/react";
import { CodeBlock } from "../components/codeblock/CodeBlock.tsx";
import { Stack } from "@mui/material";
import ThumbDownAltIcon from "@mui/icons-material/ThumbDownAlt";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";

export function SingleResponsibilitySlide() {
    return (
        <Slide>
            <h3>Single Responsibility</h3>
            <Stack sx={{ width: "100%", gap: "0.5em" }}>
                <Stack
                    direction="row"
                    sx={{ justifyContent: "space-between", alignItems: "center", gap: "0.75em" }}
                >
                    <div className="fragment fade-left" style={{ flex: 1, minWidth: 0 }}>
                        <CodeBlock
                            showCopy={false}
                            code={
                                "FUNCTION registerUser(input):\n" +
                                "    validateEmailAndPassword(input)\n" +
                                "    user = INSERT INTO users VALUES (input.email, input.password)\n" +
                                '    SEND email("Welcome!") TO user.email\n' +
                                "    RETURN user"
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
                                "FUNCTION createUser(input):\n" +
                                "    validated = validateUserInput(input)\n" +
                                "    RETURN saveUser(validated)\n" +
                                "\n" +
                                "FUNCTION notifyWelcome(user):\n" +
                                '    SEND email("Welcome!") TO user.email'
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