"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { User, Zap, Sun, Battery, Settings, Send } from "lucide-react";
import { HelioIcon } from "@/components/helio-icon";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "E aí, meu chapa! Aqui é o Hélio da Yello Solar Hub. Bora gerar luz e guardar grana? Me fala o que você tá buscando e a gente resolve sem enrolação.",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue("");
    setIsLoading(true);

    try {
      // Simular resposta da IA (integrar com API real depois)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateResponse(currentInput),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("painel") || lowerMessage.includes("módulo")) {
      return "Só os top aqui, meu chapa! Painéis com mais de 20% de eficiência e 25 anos de garantia na fita. BYD, Canadian Solar, JinkoSolar... é qualidade que não acaba. Partiu economia! Qual potência você tá mirando?";
    }

    if (lowerMessage.includes("inversor")) {
      return "Temos inversores on-grid e híbridos, tudo certificado INMETRO. Os híbridos são o bicho pra quem quer bateria junto. Sem enrolação: qual a potência do seu sistema pra eu já te indicar o ideal?";
    }

    if (lowerMessage.includes("bateria")) {
      return "Baterias LFP na veia! 10 anos de garantia, capacidades de 5kWh a 15kWh, tudo compatível com inversor híbrido. Não vai moscar, essas baterias são top pra armazenar sua energia.";
    }

    if (
      lowerMessage.includes("homologação") ||
      lowerMessage.includes("prodist")
    ) {
      return "Relaxa que a burocracia é comigo mesmo! Cuidamos de toda homologação PRODIST e Portaria 140/2022, com todos os laudos técnicos, ART e documentação no capricho. Você só espera a aprovação e energia na conta.";
    }

    return "Firmeza! Entendi sua dúvida sobre energia solar. Posso desenrolar qualquer parada: dimensionamento, equipamentos top, homologação... é só dizer que a gente resolve. O que você quer saber primeiro?";
  };

  const quickActions = [
    {
      label: "Dimensionar Sistema",
      icon: <Zap className="h-4 w-4" />,
      message: "Preciso dimensionar um sistema fotovoltaico",
    },
    {
      label: "Comparar Painéis",
      icon: <Sun className="h-4 w-4" />,
      message: "Quais painéis solares vocês recomendam?",
    },
    {
      label: "Sistema com Bateria",
      icon: <Battery className="h-4 w-4" />,
      message: "Quero um sistema com bateria",
    },
    {
      label: "Homologação",
      icon: <Settings className="h-4 w-4" />,
      message: "Como funciona a homologação?",
    },
  ];

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent mb-2">
          Hélio - Seu Consultor Solar
        </h1>
        <p className="text-muted-foreground">
          Direto ao ponto, sem enrolação! Tire suas dúvidas e bora gerar luz.
        </p>
      </div>

      {/* Quick Actions */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HelioIcon className="h-5 w-5 text-yellow-500" />
            Ações Rápidas
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="h-auto p-4 flex flex-col items-center gap-2"
                onClick={() => {
                  setInputValue(action.message);
                  handleSendMessage();
                }}
                disabled={isLoading}
              >
                {action.icon}
                <span className="text-sm text-center">{action.label}</span>
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chat Messages */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {message.role === "assistant" && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                      <HelioIcon className="h-5 w-5 text-white" />
                    </div>
                  </div>
                )}

                <div
                  className={`max-w-[70%] ${message.role === "user" ? "order-first" : ""}`}
                >
                  <div
                    className={`p-3 rounded-lg ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground ml-auto"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{message.content}</p>
                  </div>
                  <div
                    className="text-xs text-muted-foreground mt-1"
                    suppressHydrationWarning
                  >
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>

                {message.role === "user" && (
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <User className="h-4 w-4 text-primary-foreground" />
                    </div>
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 justify-start">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                    <HelioIcon className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div className="bg-muted p-3 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce animation-delay-100"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-bounce animation-delay-200"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Input */}
      <Card>
        <CardContent className="p-4">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Digite sua pergunta sobre energia solar..."
              disabled={isLoading}
              className="flex-1"
              suppressHydrationWarning
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isLoading}
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex gap-2 mt-2">
            <Badge variant="secondary" className="text-xs">
              💡 Dicas: dimensionamento, equipamentos, homologação
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        <Card>
          <CardContent className="p-4 text-center">
            <Sun className="h-8 w-8 mx-auto mb-2 text-yellow-500" />
            <h3 className="font-semibold">Consultoria Técnica</h3>
            <p className="text-sm text-muted-foreground">
              Análise completa do seu consumo e dimensionamento ideal
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Battery className="h-8 w-8 mx-auto mb-2 text-green-500" />
            <h3 className="font-semibold">Equipamentos Premium</h3>
            <p className="text-sm text-muted-foreground">
              Produtos certificados com garantia e suporte técnico
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4 text-center">
            <Settings className="h-8 w-8 mx-auto mb-2 text-blue-500" />
            <h3 className="font-semibold">Homologação Completa</h3>
            <p className="text-sm text-muted-foreground">
              Cuidamos de toda documentação PRODIST e ANEEL
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
