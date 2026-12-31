{
const QUOTES = [{"t": "Não é que tenhamos pouco tempo, é que desperdiçamos muito.", "a": "Sêneca", "c": "Sobre a brevidade da vida"}, {"t": "Sofremos mais na imaginação do que na realidade.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Enquanto adiamos, a vida passa.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Sorte é o que acontece quando a preparação encontra a oportunidade.", "a": "Sêneca", "c": "atribuída"}, {"t": "Não é porque as coisas são difíceis que não ousamos; é porque não ousamos que elas são difíceis.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Se um homem não sabe a que porto se dirige, nenhum vento lhe é favorável.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "A dificuldade fortalece a mente, como o trabalho fortalece o corpo.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Começa já a viver, e conta cada dia como uma vida à parte.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Pobre não é quem tem pouco, mas quem deseja mais.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Enquanto ensinamos, aprendemos.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Nenhum homem é livre se não for senhor de si mesmo.", "a": "Sêneca", "c": "atribuída"}, {"t": "O fogo prova o ouro; a adversidade, os homens fortes.", "a": "Sêneca", "c": "Sobre a providência"}, {"t": "A maior parte da vida escapa a quem faz mal; grande parte, a quem nada faz.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Retira-te para dentro de ti mesmo tanto quanto puderes.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Associa-te àqueles que te tornarão melhor.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Todo novo começo vem do fim de algum outro começo.", "a": "Sêneca", "c": "atribuída"}, {"t": "A vida, se bem usada, é longa.", "a": "Sêneca", "c": "Sobre a brevidade da vida"}, {"t": "Quem está em todo lugar não está em lugar nenhum.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Há mais coisas que nos assustam do que coisas que nos esmagam.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "A raiva: um ácido que faz mais mal ao recipiente que o guarda do que àquilo em que é derramado.", "a": "Sêneca", "c": "Sobre a ira"}, {"t": "Apressa-te a viver bem e pensa que cada dia é, por si só, uma vida.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Nada é tão nosso quanto o tempo.", "a": "Sêneca", "c": "Cartas a Lucílio"}, {"t": "Um presente consiste não no que é feito ou dado, mas na intenção de quem dá.", "a": "Sêneca", "c": "Sobre os benefícios"}, {"t": "Você tem poder sobre sua mente, não sobre os acontecimentos. Perceba isso e encontrará força.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "O impedimento à ação faz avançar a ação. O que está no caminho torna-se o caminho.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "A felicidade da sua vida depende da qualidade dos seus pensamentos.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Não perca mais tempo discutindo o que um bom homem deve ser. Seja um.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Pela manhã, quando custar a levantar, lembre-se: estou me levantando para fazer o trabalho de um ser humano.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Se não é certo, não faça; se não é verdade, não diga.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Faça cada ato da sua vida como se fosse o último.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "A melhor vingança é não ser como quem te feriu.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Tudo o que ouvimos é uma opinião, não um fato. Tudo o que vemos é uma perspectiva, não a verdade.", "a": "Marco Aurélio", "c": "atribuída"}, {"t": "Muito pouco é necessário para uma vida feliz; está tudo dentro de você, no seu modo de pensar.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "A alma se tinge da cor dos seus pensamentos.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Concentre-se a cada momento em fazer bem o que está diante de você.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Nunca deixe o futuro perturbá-lo. Você o enfrentará com as mesmas armas da razão que hoje o armam contra o presente.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Perder é apenas mudar.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Não aja como se fosse viver dez mil anos.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Quão mais graves são as consequências da raiva do que as suas causas.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Olhe para dentro. Dentro está a fonte do bem, que jorra sempre se você continuar cavando.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "O universo é mudança; a vida é opinião.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Aceite as coisas às quais o destino o liga e ame as pessoas com quem o destino o reúne.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Se alguém pode me mostrar que penso ou ajo errado, mudarei com prazer. Busco a verdade.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "A arte de viver é mais parecida com a luta do que com a dança.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Limite-se ao presente.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Quando acordar, diga a si mesmo: hoje vou encontrar dificuldades. E esteja pronto.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Pratique também naquilo que você desespera de conseguir.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Não espere a República de Platão; contente-se com o menor progresso.", "a": "Marco Aurélio", "c": "Meditações"}, {"t": "Não são as coisas que nos perturbam, mas as opiniões que temos sobre elas.", "a": "Epicteto", "c": "Manual"}, {"t": "Algumas coisas estão sob nosso controle e outras não.", "a": "Epicteto", "c": "Manual"}, {"t": "Primeiro diga a si mesmo o que você quer ser; depois faça o que precisa ser feito.", "a": "Epicteto", "c": "Discursos"}, {"t": "Nenhum homem é livre se não é senhor de si mesmo.", "a": "Epicteto", "c": "Fragmentos"}, {"t": "É impossível alguém aprender aquilo que acha que já sabe.", "a": "Epicteto", "c": "Discursos"}, {"t": "Se quer melhorar, aceite ser visto como tolo e ignorante.", "a": "Epicteto", "c": "Manual"}, {"t": "Temos dois ouvidos e uma boca para ouvirmos o dobro do que falamos.", "a": "Epicteto", "c": "atribuída"}, {"t": "Nenhuma grande coisa é criada de repente.", "a": "Epicteto", "c": "Discursos"}, {"t": "A riqueza não consiste em ter grandes posses, mas em ter poucas necessidades.", "a": "Epicteto", "c": "atribuída"}, {"t": "As circunstâncias não fazem o homem; apenas o revelam a si mesmo.", "a": "Epicteto", "c": "atribuída"}, {"t": "Não explique sua filosofia. Incorpore-a.", "a": "Epicteto", "c": "Manual, paráfrase"}, {"t": "Quanto maior a dificuldade, maior a glória em superá-la.", "a": "Epicteto", "c": "atribuída"}, {"t": "Não deseje que as coisas aconteçam como você quer; deseje que aconteçam como acontecem, e você viverá bem.", "a": "Epicteto", "c": "Manual"}, {"t": "Seja qual for o hábito que você quer, pratique-o.", "a": "Epicteto", "c": "Discursos"}, {"t": "Por quanto tempo ainda vai esperar para exigir de si o melhor?", "a": "Epicteto", "c": "Manual"}, {"t": "Quem ri de si mesmo nunca deixará de ter do que rir.", "a": "Epicteto", "c": "atribuída"}, {"t": "O homem sábio não se aflige pelo que não tem, mas se alegra com o que tem.", "a": "Epicteto", "c": "Fragmentos"}, {"t": "Cuide dos detalhes; o hábito se forma nas pequenas coisas.", "a": "Epicteto", "c": "Discursos, paráfrase"}, {"t": "O vento apaga uma vela e alimenta o fogo. Você quer ser o fogo e desejar o vento.", "a": "Nassim Nicholas Taleb", "c": "Antifrágil"}, {"t": "Antifragilidade vai além da resiliência: o resiliente resiste ao choque; o antifrágil melhora.", "a": "Nassim Nicholas Taleb", "c": "Antifrágil"}, {"t": "Não me diga o que você pensa, me diga o que você tem no seu portfólio.", "a": "Nassim Nicholas Taleb", "c": "Skin in the Game"}, {"t": "Nunca pergunte a um barbeiro se você precisa de um corte de cabelo.", "a": "Nassim Nicholas Taleb", "c": "Skin in the Game, citando ditado"}, {"t": "Para ganhar dinheiro, primeiro é preciso sobreviver.", "a": "Nassim Nicholas Taleb", "c": "Skin in the Game, paráfrase"}, {"t": "Ausência de evidência não é evidência de ausência.", "a": "Nassim Nicholas Taleb", "c": "A Lógica do Cisne Negro"}, {"t": "Os três vícios mais nocivos: heroína, carboidratos e salário mensal.", "a": "Nassim Nicholas Taleb", "c": "A Cama de Procrusto"}, {"t": "Se você vê uma fraude e não diz que é fraude, você é uma fraude.", "a": "Nassim Nicholas Taleb", "c": "Skin in the Game"}, {"t": "O que não mata me torna mais forte — mas só se eu tiver margem para errar.", "a": "Nassim Nicholas Taleb", "c": "Antifrágil, paráfrase"}, {"t": "A sorte favorece os preparados.", "a": "Nassim Nicholas Taleb", "c": "Iludidos pelo Acaso, citando Pasteur"}, {"t": "Nunca atravesse um rio só porque ele tem, em média, um metro de profundidade.", "a": "Nassim Nicholas Taleb", "c": "A Lógica do Cisne Negro"}, {"t": "A robustez está no que você evita, não no que você faz.", "a": "Nassim Nicholas Taleb", "c": "Antifrágil, paráfrase"}, {"t": "Ser rico é ter tempo livre para fazer o que quiser.", "a": "Nassim Nicholas Taleb", "c": "A Cama de Procrusto, paráfrase"}, {"t": "Não confunda sorte com competência.", "a": "Nassim Nicholas Taleb", "c": "Iludidos pelo Acaso"}, {"t": "Um peru alimentado por mil dias tem cada vez mais certeza de que o fazendeiro o ama — até o Dia de Ação de Graças.", "a": "Nassim Nicholas Taleb", "c": "A Lógica do Cisne Negro"}, {"t": "Quem não arrisca a própria pele não deveria dar conselhos.", "a": "Nassim Nicholas Taleb", "c": "Skin in the Game, paráfrase"}, {"t": "A história não rasteja; ela salta.", "a": "Nassim Nicholas Taleb", "c": "A Lógica do Cisne Negro"}, {"t": "Os livros que você não leu são mais importantes do que os que leu.", "a": "Nassim Nicholas Taleb", "c": "A Lógica do Cisne Negro, a antibiblioteca"}, {"t": "Fique com fome, fique tolo.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Você não consegue ligar os pontos olhando para frente; só consegue ligá-los olhando para trás.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Seu tempo é limitado, então não o desperdice vivendo a vida de outra pessoa.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "A única maneira de fazer um ótimo trabalho é amar o que você faz.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Foco significa dizer não às cem outras boas ideias.", "a": "Steve Jobs", "c": "WWDC, 1997"}, {"t": "Inovação é dizer não a mil coisas.", "a": "Steve Jobs", "c": "atribuída, 1997"}, {"t": "Simplicidade pode ser mais difícil que complexidade.", "a": "Steve Jobs", "c": "BusinessWeek, 1998"}, {"t": "Sou tão orgulhoso do que não fizemos quanto do que fizemos.", "a": "Steve Jobs", "c": "BusinessWeek, 2004"}, {"t": "Seja um padrão de qualidade. Algumas pessoas não estão acostumadas a um ambiente onde se espera excelência.", "a": "Steve Jobs", "c": "atribuída"}, {"t": "Ter a coragem de seguir seu coração e sua intuição. Eles já sabem o que você realmente quer se tornar.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Lembrar que vou morrer em breve é a ferramenta mais importante que encontrei para fazer as grandes escolhas.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Se hoje fosse o último dia da minha vida, eu gostaria de fazer o que vou fazer hoje?", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Design não é só como parece. Design é como funciona.", "a": "Steve Jobs", "c": "New York Times, 2003"}, {"t": "Os verdadeiros artistas entregam.", "a": "Steve Jobs", "c": "Lema interno do Macintosh, 1983"}, {"t": "Às vezes a vida vai te acertar a cabeça com um tijolo. Não perca a fé.", "a": "Steve Jobs", "c": "Discurso em Stanford, 2005"}, {"t": "Regra nº 1: nunca perca dinheiro. Regra nº 2: nunca esqueça a regra nº 1.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Seja temeroso quando os outros forem gananciosos, e ganancioso quando os outros forem temerosos.", "a": "Warren Buffett", "c": "Carta aos acionistas, 1986"}, {"t": "Preço é o que você paga. Valor é o que você leva.", "a": "Warren Buffett", "c": "Carta aos acionistas, 2008"}, {"t": "Risco vem de não saber o que você está fazendo.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "O mercado de ações é um mecanismo para transferir dinheiro dos impacientes para os pacientes.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Leva 20 anos para construir uma reputação e cinco minutos para arruiná-la.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Alguém está sentado à sombra hoje porque alguém plantou uma árvore há muito tempo.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Só quando a maré baixa você descobre quem estava nadando pelado.", "a": "Warren Buffett", "c": "Carta aos acionistas, 2001"}, {"t": "A diferença entre pessoas bem-sucedidas e muito bem-sucedidas é que as muito bem-sucedidas dizem não a quase tudo.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "O melhor investimento que você pode fazer é em si mesmo.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Não é preciso ser um gênio. Investir não é um jogo em que quem tem QI 160 vence quem tem 130.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Nosso período de manutenção favorito é para sempre.", "a": "Warren Buffett", "c": "Carta aos acionistas, 1988"}, {"t": "Os hábitos da mente são leves demais para serem sentidos até ficarem pesados demais para serem quebrados.", "a": "Warren Buffett", "c": "citando Samuel Johnson"}, {"t": "Você não precisa fazer coisas extraordinárias para obter resultados extraordinários.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Ampla diversificação só é necessária quando os investidores não entendem o que estão fazendo.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "O investidor de hoje não lucra com o crescimento de ontem.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Nunca teste a profundidade de um rio com os dois pés.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Se você não encontrar uma forma de ganhar dinheiro enquanto dorme, trabalhará até morrer.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Escolha sua companhia com cuidado: você tende a se parecer com as pessoas com quem anda.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Não economize o que sobra depois de gastar; gaste o que sobra depois de economizar.", "a": "Warren Buffett", "c": "atribuída"}, {"t": "Grandes oportunidades aparecem raramente. Quando chover ouro, use um balde, não um dedal.", "a": "Warren Buffett", "c": "Carta aos acionistas, 2009"}, {"t": "O mais importante a fazer quando você se encontra num buraco é parar de cavar.", "a": "Warren Buffett", "c": "Carta aos acionistas, 2006"}, {"t": "Nada na vida é tão importante quanto você pensa que é enquanto está pensando nisso.", "a": "Daniel Kahneman", "c": "Rápido e Devagar"}, {"t": "Somos cegos para a nossa cegueira.", "a": "Daniel Kahneman", "c": "Rápido e Devagar"}, {"t": "O que você vê é tudo o que existe.", "a": "Daniel Kahneman", "c": "Rápido e Devagar, WYSIATI"}, {"t": "As perdas pesam mais do que os ganhos.", "a": "Daniel Kahneman", "c": "Rápido e Devagar, aversão à perda"}, {"t": "A confiança é um sentimento, não uma prova de que você está certo.", "a": "Daniel Kahneman", "c": "Rápido e Devagar, paráfrase"}, {"t": "Uma forma confiável de fazer as pessoas acreditarem em mentiras é a repetição frequente.", "a": "Daniel Kahneman", "c": "Rápido e Devagar"}, {"t": "Ruído: onde há julgamento, há ruído — e mais do que você imagina.", "a": "Daniel Kahneman", "c": "Ruído"}, {"t": "O esforço mental é seletivo: preste atenção onde importa.", "a": "Daniel Kahneman", "c": "Rápido e Devagar, paráfrase"}, {"t": "Por que esconder as deficiências em vez de superá-las?", "a": "Carol Dweck", "c": "Mindset"}, {"t": "Ainda não. O poder do 'ainda' muda tudo.", "a": "Carol Dweck", "c": "TED, O poder de acreditar que se pode melhorar"}, {"t": "Habilidades podem ser cultivadas por meio do esforço.", "a": "Carol Dweck", "c": "Mindset"}, {"t": "Não se trata de ser bom; trata-se de ficar melhor.", "a": "Carol Dweck", "c": "Mindset, paráfrase"}, {"t": "O fracasso é uma ação, não uma identidade.", "a": "Carol Dweck", "c": "Mindset, paráfrase"}, {"t": "Ame o processo, não só o resultado.", "a": "Carol Dweck", "c": "Mindset, paráfrase"}, {"t": "Há exatamente duas coisas que determinam como nossa vida acontece: a qualidade das decisões e a sorte.", "a": "Annie Duke", "c": "Pensar em Apostas"}, {"t": "Resultado ruim não significa decisão ruim.", "a": "Annie Duke", "c": "Pensar em Apostas, paráfrase"}, {"t": "Ser bom em decidir é ser bom em dizer 'não tenho certeza'.", "a": "Annie Duke", "c": "Pensar em Apostas, paráfrase"}, {"t": "Um pré-mortem é investigar algo terrível antes que aconteça.", "a": "Annie Duke", "c": "Pensar em Apostas"}, {"t": "Quer apostar? A pergunta que obriga a calibrar a própria certeza.", "a": "Annie Duke", "c": "Pensar em Apostas, paráfrase"}, {"t": "Desistir na hora certa é uma habilidade, não uma fraqueza.", "a": "Annie Duke", "c": "Quit, paráfrase"}, {"t": "Um evento previsto para acontecer 30% das vezes vai acontecer bastante.", "a": "Annie Duke", "c": "Pensar em Apostas"}, {"t": "Separe a qualidade da decisão da qualidade do resultado.", "a": "Annie Duke", "c": "Pensar em Apostas, paráfrase"}, {"t": "Errei mais de 9 mil arremessos na carreira. Perdi quase 300 jogos. Falhei de novo e de novo. Por isso tive sucesso.", "a": "Michael Jordan", "c": "Comercial Nike, 1997"}, {"t": "Posso aceitar o fracasso; todo mundo falha em algo. Mas não posso aceitar não tentar.", "a": "Michael Jordan", "c": "I Can't Accept Not Trying"}, {"t": "Talento vence jogos, mas trabalho em equipe e inteligência vencem campeonatos.", "a": "Michael Jordan", "c": "atribuída"}, {"t": "Se você encontrar um muro, não se vire e desista. Descubra como escalá-lo, atravessá-lo ou contorná-lo.", "a": "Michael Jordan", "c": "atribuída"}, {"t": "Alguns querem que aconteça, outros desejam que aconteça, outros fazem acontecer.", "a": "Michael Jordan", "c": "atribuída"}, {"t": "Passo a passo. Não vejo outra forma de realizar algo.", "a": "Michael Jordan", "c": "I Can't Accept Not Trying"}, {"t": "Você precisa esperar coisas de si mesmo antes de conseguir fazê-las.", "a": "Michael Jordan", "c": "atribuída"}, {"t": "Os fundamentos nunca mudam.", "a": "Michael Jordan", "c": "atribuída"}, {"t": "Limites, como medos, muitas vezes são apenas ilusões.", "a": "Michael Jordan", "c": "Discurso no Hall da Fama, 2009"}, {"t": "Seja quem você for, seja qual for a posição social que você tenha, tenha sempre como meta muita força, muita determinação.", "a": "Ayrton Senna", "c": "entrevista"}, {"t": "No que diz respeito ao empenho, ao compromisso, ao esforço, à dedicação, não existe meio-termo.", "a": "Ayrton Senna", "c": "entrevista"}, {"t": "Se você não vai mais em busca de uma brecha, você não é mais um piloto.", "a": "Ayrton Senna", "c": "entrevista a Jackie Stewart, 1990"}, {"t": "Eu não tenho ídolos. Admiro o trabalho, a dedicação e a competência.", "a": "Ayrton Senna", "c": "entrevista"}, {"t": "O importante é ganhar. Tudo e sempre.", "a": "Ayrton Senna", "c": "entrevista"}, {"t": "Quanto mais você melhora, mais percebe o quanto ainda pode melhorar.", "a": "Ayrton Senna", "c": "atribuída"}, {"t": "Com todas as dificuldades, temos que seguir em frente.", "a": "Ayrton Senna", "c": "entrevista"}, {"t": "Eu tive que trabalhar muito duro para fazer parecer fácil.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "Você pode trabalhar mais do que achava possível e ainda assim perder.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "É só um ponto.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "Energia negativa é energia desperdiçada.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "Dê o seu melhor. Arrisque seus golpes. Jogue livre. Tente de tudo.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "'Sem esforço' é um mito.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "A vida é muito maior que a quadra.", "a": "Roger Federer", "c": "Discurso em Dartmouth, 2024"}, {"t": "A mudança não virá se esperarmos por outra pessoa ou outro momento. Nós somos quem esperávamos.", "a": "Barack Obama", "c": "Discurso, 2008"}, {"t": "Sim, nós podemos.", "a": "Barack Obama", "c": "Campanha de 2008"}, {"t": "O progresso nem sempre vem em linha reta.", "a": "Barack Obama", "c": "atribuída"}, {"t": "A melhor forma de não se sentir impotente é se levantar e fazer algo.", "a": "Barack Obama", "c": "atribuída"}, {"t": "O futuro recompensa quem segue em frente.", "a": "Barack Obama", "c": "Discurso, 2012"}, {"t": "Transformar o impossível em possível.", "a": "Guilherme Benchimol", "c": "lema da XP, citado em 'Na Raça'"}, {"t": "Somos o que fazemos repetidamente. Excelência, então, não é um ato, mas um hábito.", "a": "Will Durant", "c": "resumindo Aristóteles"}, {"t": "A paciência é amarga, mas seu fruto é doce.", "a": "Jean-Jacques Rousseau", "c": "Emílio"}, {"t": "Conhece-te a ti mesmo.", "a": "Inscrição do Templo de Delfos", "c": "via Sócrates"}, {"t": "Uma vida não examinada não vale a pena ser vivida.", "a": "Sócrates", "c": "Apologia, de Platão"}, {"t": "A jornada de mil milhas começa com um único passo.", "a": "Lao-Tsé", "c": "Tao Te Ching"}, {"t": "Não importa quão devagar você vá, desde que não pare.", "a": "Confúcio", "c": "atribuída"}, {"t": "Quem conhece os outros é sábio; quem conhece a si mesmo é iluminado.", "a": "Lao-Tsé", "c": "Tao Te Ching"}, {"t": "Aquele que tem um porquê para viver pode suportar quase qualquer como.", "a": "Friedrich Nietzsche", "c": "Crepúsculo dos Ídolos"}, {"t": "O que não me mata me fortalece.", "a": "Friedrich Nietzsche", "c": "Crepúsculo dos Ídolos"}, {"t": "Tudo pode ser tirado de um homem, menos a última das liberdades: escolher sua atitude.", "a": "Viktor Frankl", "c": "Em Busca de Sentido"}, {"t": "Entre o estímulo e a resposta há um espaço. Nesse espaço está nosso poder de escolher.", "a": "Viktor Frankl", "c": "atribuída, popularizada por Covey"}, {"t": "Quando não podemos mais mudar uma situação, somos desafiados a mudar a nós mesmos.", "a": "Viktor Frankl", "c": "Em Busca de Sentido"}, {"t": "A felicidade depende de nós mesmos.", "a": "Aristóteles", "c": "Ética a Nicômaco, paráfrase"}, {"t": "O começo é a metade do todo.", "a": "Aristóteles", "c": "Política, citando provérbio"}, {"t": "Pense devagar, aja rápido.", "a": "Provérbio grego", "c": "atribuído"}, {"t": "Penso, logo existo.", "a": "René Descartes", "c": "Discurso do Método"}, {"t": "O homem está condenado a ser livre.", "a": "Jean-Paul Sartre", "c": "O Existencialismo é um Humanismo"}, {"t": "É preciso imaginar Sísifo feliz.", "a": "Albert Camus", "c": "O Mito de Sísifo"}, {"t": "No meio do inverno, descobri que havia em mim um verão invencível.", "a": "Albert Camus", "c": "Retorno a Tipasa"}, {"t": "Todos os problemas da humanidade vêm da incapacidade do homem de ficar sentado quieto num quarto, sozinho.", "a": "Blaise Pascal", "c": "Pensamentos"}, {"t": "Escrevi uma carta longa porque não tive tempo de fazê-la curta.", "a": "Blaise Pascal", "c": "Cartas Provinciais"}, {"t": "Se eu vi mais longe, foi por estar sobre os ombros de gigantes.", "a": "Isaac Newton", "c": "Carta a Robert Hooke, 1675"}, {"t": "Investir em conhecimento rende sempre os melhores juros.", "a": "Benjamin Franklin", "c": "atribuída"}, {"t": "Ao falhar em se preparar, você se prepara para falhar.", "a": "Benjamin Franklin", "c": "atribuída"}, {"t": "Perdeu tempo? Tempo é dinheiro.", "a": "Benjamin Franklin", "c": "Conselhos a um jovem comerciante, 1748"}, {"t": "Deitar cedo e cedo levantar dá saúde, riqueza e sabedoria.", "a": "Benjamin Franklin", "c": "Almanaque do Pobre Ricardo"}, {"t": "Não é o crítico que importa. O crédito pertence ao homem que está de fato na arena.", "a": "Theodore Roosevelt", "c": "Discurso 'O Homem na Arena', 1910"}, {"t": "Faça o que puder, com o que tiver, onde estiver.", "a": "Theodore Roosevelt", "c": "Autobiografia, citando Squire Bill Widener"}, {"t": "Comparação é o ladrão da alegria.", "a": "Theodore Roosevelt", "c": "atribuída"}, {"t": "Sempre parece impossível até que seja feito.", "a": "Nelson Mandela", "c": "atribuída"}, {"t": "Eu nunca perco. Ou eu ganho, ou eu aprendo.", "a": "Nelson Mandela", "c": "atribuída"}, {"t": "A educação é a arma mais poderosa que você pode usar para mudar o mundo.", "a": "Nelson Mandela", "c": "Discurso, 2003"}, {"t": "Se você está passando pelo inferno, continue andando.", "a": "Winston Churchill", "c": "atribuída"}, {"t": "Nunca, nunca, nunca desista.", "a": "Winston Churchill", "c": "Discurso em Harrow, 1941"}, {"t": "Um pessimista vê a dificuldade em cada oportunidade; um otimista vê a oportunidade em cada dificuldade.", "a": "Winston Churchill", "c": "atribuída"}, {"t": "Planos são inúteis, mas planejar é indispensável.", "a": "Dwight D. Eisenhower", "c": "Discurso, 1957"}, {"t": "O que é importante raramente é urgente, e o que é urgente raramente é importante.", "a": "Dwight D. Eisenhower", "c": "Discurso, 1954, paráfrase"}, {"t": "A melhor maneira de prever o futuro é criá-lo.", "a": "Peter Drucker", "c": "atribuída"}, {"t": "Não há nada tão inútil quanto fazer com grande eficiência algo que não deveria ser feito.", "a": "Peter Drucker", "c": "Harvard Business Review, 1963"}, {"t": "O que é medido é gerenciado.", "a": "Peter Drucker", "c": "atribuída"}, {"t": "A cultura come a estratégia no café da manhã.", "a": "Peter Drucker", "c": "atribuída"}, {"t": "Dê-me seis horas para derrubar uma árvore e passarei as quatro primeiras afiando o machado.", "a": "Provérbio popular", "c": "frequentemente atribuído a Lincoln"}, {"t": "Eu ando devagar, mas nunca ando para trás.", "a": "Abraham Lincoln", "c": "atribuída"}, {"t": "A disciplina é escolher entre o que você quer agora e o que você mais quer.", "a": "Abraham Lincoln", "c": "atribuída"}, {"t": "A simplicidade é o último grau de sofisticação.", "a": "Leonardo da Vinci", "c": "atribuída"}, {"t": "O aprendizado nunca esgota a mente.", "a": "Leonardo da Vinci", "c": "Cadernos"}, {"t": "Sinto-me como aquele que, tendo aprendido a ler, quer aprender ainda mais.", "a": "Leonardo da Vinci", "c": "Cadernos, paráfrase"}, {"t": "Impossível é uma palavra que só se encontra no dicionário dos tolos.", "a": "Napoleão Bonaparte", "c": "atribuída"}, {"t": "A coragem não é a ausência do medo, mas o triunfo sobre ele.", "a": "Nelson Mandela", "c": "Longa Caminhada até a Liberdade, paráfrase"}, {"t": "A verdadeira medida de um homem não está onde ele se encontra nos momentos de conforto, mas nos momentos de desafio.", "a": "Martin Luther King Jr.", "c": "A Força de Amar"}, {"t": "Dê o primeiro passo com fé. Você não precisa ver a escada inteira.", "a": "Martin Luther King Jr.", "c": "atribuída"}, {"t": "Se não pode voar, corra. Se não pode correr, ande. Mas continue em frente.", "a": "Martin Luther King Jr.", "c": "Discurso, 1967"}, {"t": "Gênio é 1% inspiração e 99% transpiração.", "a": "Thomas Edison", "c": "Harper's Monthly, 1932"}, {"t": "Não falhei. Apenas descobri 10 mil formas que não funcionam.", "a": "Thomas Edison", "c": "atribuída"}, {"t": "Nossa maior fraqueza está em desistir. A forma mais certa de vencer é tentar mais uma vez.", "a": "Thomas Edison", "c": "atribuída"}, {"t": "Imaginação é mais importante que conhecimento.", "a": "Albert Einstein", "c": "Entrevista ao Saturday Evening Post, 1929"}, {"t": "A vida é como andar de bicicleta: para manter o equilíbrio, é preciso continuar se movendo.", "a": "Albert Einstein", "c": "Carta ao filho Eduard, 1930"}, {"t": "Não é que eu seja tão inteligente; é que fico mais tempo com os problemas.", "a": "Albert Einstein", "c": "atribuída"}, {"t": "Quem nunca cometeu um erro nunca tentou nada novo.", "a": "Albert Einstein", "c": "atribuída"}, {"t": "A persistência é o caminho do êxito.", "a": "Charles Chaplin", "c": "atribuída"}, {"t": "A vida é uma tragédia vista de perto, mas uma comédia vista de longe.", "a": "Charles Chaplin", "c": "atribuída"}, {"t": "Ou você conduz o dia, ou o dia conduz você.", "a": "Jim Rohn", "c": "atribuída"}, {"t": "Disciplina é a ponte entre metas e realizações.", "a": "Jim Rohn", "c": "atribuída"}, {"t": "Você é a média das cinco pessoas com quem mais convive.", "a": "Jim Rohn", "c": "atribuída"}, {"t": "Sucesso não é algo que você persegue; é algo que você atrai pela pessoa que se torna.", "a": "Jim Rohn", "c": "atribuída"}, {"t": "Ou você paga o preço da disciplina, ou o preço do arrependimento.", "a": "Jim Rohn", "c": "atribuída"}, {"t": "Inverta, sempre inverta.", "a": "Charlie Munger", "c": "citando Carl Jacobi"}, {"t": "O grande dinheiro não está em comprar e vender, mas em esperar.", "a": "Charlie Munger", "c": "atribuída"}, {"t": "Passe cada dia tentando ser um pouco mais sábio do que era quando acordou.", "a": "Charlie Munger", "c": "Discurso na USC, 2007"}, {"t": "Tudo o que quero saber é onde vou morrer, para nunca ir lá.", "a": "Charlie Munger", "c": "Discurso em Harvard, 1986, paráfrase"}, {"t": "Três coisas arruínam pessoas: drogas, álcool e alavancagem.", "a": "Charlie Munger", "c": "Reunião Berkshire"}, {"t": "Saiba o que você possui e saiba por que possui.", "a": "Peter Lynch", "c": "One Up on Wall Street"}, {"t": "Muito mais dinheiro foi perdido por investidores se preparando para correções do que nas próprias correções.", "a": "Peter Lynch", "c": "atribuída"}, {"t": "Dor + Reflexão = Progresso.", "a": "Ray Dalio", "c": "Princípios"}, {"t": "Quem vive pela bola de cristal está destinado a comer vidro moído.", "a": "Ray Dalio", "c": "Princípios, citando ditado"}, {"t": "Abrace a realidade e lide com ela.", "a": "Ray Dalio", "c": "Princípios"}, {"t": "Diversificar bem é o Santo Graal do investimento.", "a": "Ray Dalio", "c": "Princípios, paráfrase"}, {"t": "O mercado pode permanecer irracional por mais tempo do que você pode permanecer solvente.", "a": "Ditado de mercado", "c": "atribuído a John Maynard Keynes"}, {"t": "Corte as perdas e deixe os lucros correrem.", "a": "David Ricardo", "c": "atribuída, regra clássica de mercado"}, {"t": "Não há nada novo em Wall Street. O que acontece hoje já aconteceu antes e vai acontecer de novo.", "a": "Jesse Livermore", "c": "Reminiscências de um Operador da Bolsa"}, {"t": "O dinheiro é feito sentando, não negociando.", "a": "Jesse Livermore", "c": "Reminiscências de um Operador da Bolsa, paráfrase"}, {"t": "O mercado nunca está errado; as opiniões frequentemente estão.", "a": "Jesse Livermore", "c": "atribuída"}, {"t": "O investidor inteligente é um realista que vende para otimistas e compra de pessimistas.", "a": "Benjamin Graham", "c": "O Investidor Inteligente"}, {"t": "No curto prazo o mercado é uma máquina de votar; no longo prazo, uma balança.", "a": "Benjamin Graham", "c": "via Warren Buffett"}, {"t": "O maior problema do investidor — e seu pior inimigo — provavelmente é ele mesmo.", "a": "Benjamin Graham", "c": "O Investidor Inteligente"}, {"t": "Fazer dinheiro tem pouco a ver com o quanto você é inteligente e muito a ver com como você se comporta.", "a": "Morgan Housel", "c": "A Psicologia Financeira"}, {"t": "Riqueza é o que você não vê.", "a": "Morgan Housel", "c": "A Psicologia Financeira"}, {"t": "A capacidade de fazer o que quiser, quando quiser, com quem quiser, é o maior dividendo do dinheiro.", "a": "Morgan Housel", "c": "A Psicologia Financeira"}, {"t": "Sobreviver é o que dá aos juros compostos o tempo de fazer mágica.", "a": "Morgan Housel", "c": "A Psicologia Financeira, paráfrase"}, {"t": "Juros compostos são a oitava maravilha do mundo.", "a": "Ditado financeiro", "c": "frequentemente atribuído a Einstein"}, {"t": "Planeje como um pessimista e sonhe como um otimista.", "a": "Morgan Housel", "c": "A Psicologia Financeira, paráfrase"}, {"t": "Os vencedores sabem perder pequeno.", "a": "Ditado de traders", "c": ""}, {"t": "Planeje o trade e opere o plano.", "a": "Ditado de traders", "c": ""}, {"t": "Proteja o capital: sem ele, não há próximo trade.", "a": "Ditado de traders", "c": ""}, {"t": "A tendência é sua amiga.", "a": "Ditado de traders", "c": ""}, {"t": "O mercado não sabe que você está nele.", "a": "Mark Douglas", "c": "Trading in the Zone, paráfrase"}, {"t": "Qualquer coisa pode acontecer no mercado.", "a": "Mark Douglas", "c": "Trading in the Zone"}, {"t": "Pense em probabilidades, não em certezas.", "a": "Mark Douglas", "c": "Trading in the Zone, paráfrase"}, {"t": "O que importa não é se você está certo ou errado, mas quanto ganha quando está certo e quanto perde quando está errado.", "a": "George Soros", "c": "atribuída, via Stanley Druckenmiller"}, {"t": "Sonho grande e sonho pequeno dão o mesmo trabalho.", "a": "Jorge Paulo Lemann", "c": "atribuída"}, {"t": "Gente boa atrai gente boa.", "a": "Jorge Paulo Lemann", "c": "Sonho Grande, paráfrase"}, {"t": "Se você não tem vergonha da primeira versão do seu produto, lançou tarde demais.", "a": "Reid Hoffman", "c": "atribuída"}, {"t": "Seu cliente mais insatisfeito é sua maior fonte de aprendizado.", "a": "Bill Gates", "c": "A Empresa na Velocidade do Pensamento"}, {"t": "Superestimamos o que podemos fazer em um ano e subestimamos o que podemos fazer em dez.", "a": "Bill Gates", "c": "atribuída"}, {"t": "O sucesso é um péssimo professor: faz pessoas inteligentes acharem que não podem perder.", "a": "Bill Gates", "c": "A Estrada do Futuro"}, {"t": "Se você acha que pode ou que não pode, está certo.", "a": "Henry Ford", "c": "atribuída"}, {"t": "Obstáculos são aquelas coisas assustadoras que você vê quando tira os olhos da meta.", "a": "Henry Ford", "c": "atribuída"}, {"t": "Qualidade é fazer certo quando ninguém está olhando.", "a": "Henry Ford", "c": "atribuída"}, {"t": "Para começar, pare de falar e comece a fazer.", "a": "Walt Disney", "c": "atribuída"}, {"t": "Se você pode sonhar, você pode fazer.", "a": "Walt Disney", "c": "atribuída, criada por Tom Fitzgerald para o Epcot"}, {"t": "Seja teimoso na visão, mas flexível nos detalhes.", "a": "Jeff Bezos", "c": "atribuída"}, {"t": "Sua marca é o que as pessoas dizem sobre você quando você não está na sala.", "a": "Jeff Bezos", "c": "atribuída"}, {"t": "Se você dobrar o número de experimentos por ano, vai dobrar sua inventividade.", "a": "Jeff Bezos", "c": "atribuída"}, {"t": "Pergunte-se: aos 80 anos, vou me arrepender de não ter tentado?", "a": "Jeff Bezos", "c": "Estrutura de minimização de arrependimentos"}, {"t": "Quando algo é importante o suficiente, você faz mesmo que as chances não estejam a seu favor.", "a": "Elon Musk", "c": "Entrevista, 2013"}, {"t": "Persistência é muito importante. Não desista a não ser que seja forçado.", "a": "Elon Musk", "c": "atribuída"}, {"t": "Apenas faça.", "a": "Nike", "c": "slogan criado por Dan Wieden, 1988"}, {"t": "Pense diferente.", "a": "Apple", "c": "campanha publicitária, 1997"}, {"t": "Mova-se rápido.", "a": "Mark Zuckerberg", "c": "lema do Facebook, paráfrase"}, {"t": "Feito é melhor que perfeito.", "a": "Lema do Facebook", "c": "pôster na sede da empresa"}, {"t": "Os covardes nunca tentaram, os fracos morreram pelo caminho; só nós seguimos em frente.", "a": "Phil Knight", "c": "A Marca da Vitória, paráfrase"}, {"t": "Não pare.", "a": "Phil Knight", "c": "A Marca da Vitória"}, {"t": "Altas expectativas são a chave para tudo.", "a": "Sam Walton", "c": "atribuída"}, {"t": "Comemore seus sucessos. Encontre humor nos seus fracassos.", "a": "Sam Walton", "c": "Regras para construir um negócio"}, {"t": "Faça uma coisa e faça muito bem.", "a": "Larry Page", "c": "Filosofia do Google, paráfrase"}, {"t": "Quanto mais você aprende, mais você ganha.", "a": "Ditado de empreendedores", "c": ""}, {"t": "A excelência não é um destino; é uma jornada contínua.", "a": "Brian Tracy", "c": "atribuída"}, {"t": "Coma o sapo: faça primeiro a tarefa mais difícil.", "a": "Brian Tracy", "c": "Engula o Sapo, paráfrase"}, {"t": "Se você não priorizar sua vida, alguém fará isso por você.", "a": "Greg McKeown", "c": "Essencialismo"}, {"t": "Menos, porém melhor.", "a": "Greg McKeown", "c": "Essencialismo, citando Dieter Rams"}, {"t": "Se não é um 'sim' claro, então é um 'não' claro.", "a": "Greg McKeown", "c": "Essencialismo"}, {"t": "Você pode fazer qualquer coisa, mas não tudo.", "a": "Greg McKeown", "c": "Essencialismo, citando David Allen"}, {"t": "Proteja o ativo: você.", "a": "Greg McKeown", "c": "Essencialismo, sobre sono e descanso"}, {"t": "O caminho do essencialista é a busca disciplinada por menos.", "a": "Greg McKeown", "c": "Essencialismo"}, {"t": "Você não sobe ao nível das suas metas; você cai ao nível dos seus sistemas.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "Cada ação é um voto no tipo de pessoa que você quer se tornar.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "Hábitos são os juros compostos do autoaperfeiçoamento.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "Nunca falhe duas vezes.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "Torne óbvio, atraente, fácil e satisfatório.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "1% melhor a cada dia: quase 37 vezes melhor em um ano.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "Comece com o fim em mente.", "a": "Stephen Covey", "c": "Os 7 Hábitos"}, {"t": "Primeiro o mais importante.", "a": "Stephen Covey", "c": "Os 7 Hábitos"}, {"t": "O principal é manter o principal como principal.", "a": "Stephen Covey", "c": "Primeiro o Mais Importante"}, {"t": "Procure primeiro compreender, depois ser compreendido.", "a": "Stephen Covey", "c": "Os 7 Hábitos"}, {"t": "Afine o instrumento.", "a": "Stephen Covey", "c": "Os 7 Hábitos, o 7º hábito"}, {"t": "Concentração profunda é o superpoder do século XXI.", "a": "Cal Newport", "c": "Trabalho Focado, paráfrase"}, {"t": "Seja tão bom que não possam ignorar você.", "a": "Steve Martin", "c": "via Cal Newport"}, {"t": "Clareza sobre o que importa gera tranquilidade para dizer não ao resto.", "a": "Cal Newport", "c": "Trabalho Focado, paráfrase"}, {"t": "O obstáculo é o caminho.", "a": "Ryan Holiday", "c": "título do livro, inspirado em Marco Aurélio"}, {"t": "O ego é o inimigo.", "a": "Ryan Holiday", "c": "título do livro"}, {"t": "A quietude é a chave.", "a": "Ryan Holiday", "c": "título do livro"}, {"t": "Disciplina é destino.", "a": "Ryan Holiday", "c": "título do livro"}, {"t": "Disciplina é liberdade.", "a": "Jocko Willink", "c": "Discipline Equals Freedom"}, {"t": "Bom. Recebeu um revés? Bom. Agora tem mais tempo para treinar.", "a": "Jocko Willink", "c": "Good, paráfrase"}, {"t": "Responsabilidade extrema: não há equipes ruins, só líderes ruins.", "a": "Jocko Willink", "c": "Extreme Ownership"}, {"t": "Quando você quer muito uma coisa, todo o universo conspira para que você realize seu desejo.", "a": "Paulo Coelho", "c": "O Alquimista"}, {"t": "É justamente a possibilidade de realizar um sonho que torna a vida interessante.", "a": "Paulo Coelho", "c": "O Alquimista"}, {"t": "O medo de sofrer é pior que o próprio sofrimento.", "a": "Paulo Coelho", "c": "O Alquimista"}, {"t": "Viver é muito perigoso.", "a": "João Guimarães Rosa", "c": "Grande Sertão: Veredas"}, {"t": "O correr da vida embrulha tudo. O que ela quer da gente é coragem.", "a": "João Guimarães Rosa", "c": "Grande Sertão: Veredas"}, {"t": "Mestre não é quem sempre ensina, mas quem de repente aprende.", "a": "João Guimarães Rosa", "c": "Grande Sertão: Veredas"}, {"t": "Ao vencedor, as batatas!", "a": "Machado de Assis", "c": "Quincas Borba"}, {"t": "Liberdade é pouco. O que eu desejo ainda não tem nome.", "a": "Clarice Lispector", "c": "Perto do Coração Selvagem"}, {"t": "A coragem é a primeira das qualidades humanas, porque garante todas as outras.", "a": "Winston Churchill", "c": "atribuída"}, {"t": "O segredo de avançar é começar.", "a": "Ditado popular", "c": "frequentemente atribuído a Mark Twain"}, {"t": "Daqui a vinte anos você estará mais decepcionado pelas coisas que não fez do que pelas que fez.", "a": "H. Jackson Brown Jr.", "c": "P.S. I Love You, frequentemente atribuído a Mark Twain"}, {"t": "Tudo o que temos de decidir é o que fazer com o tempo que nos é dado.", "a": "Gandalf (J.R.R. Tolkien)", "c": "O Senhor dos Anéis"}, {"t": "Nem todos que vagueiam estão perdidos.", "a": "J.R.R. Tolkien", "c": "O Senhor dos Anéis"}, {"t": "Mesmo a menor pessoa pode mudar o curso do futuro.", "a": "Galadriel (J.R.R. Tolkien)", "c": "A Sociedade do Anel, filme"}, {"t": "São as nossas escolhas que revelam o que realmente somos, muito mais do que as nossas habilidades.", "a": "Alvo Dumbledore (J.K. Rowling)", "c": "Harry Potter e a Câmara Secreta"}, {"t": "Não adianta viver sonhando e esquecer de viver.", "a": "Alvo Dumbledore (J.K. Rowling)", "c": "Harry Potter e a Pedra Filosofal"}, {"t": "A felicidade pode ser encontrada mesmo nas horas mais sombrias, se lembrarmos de acender a luz.", "a": "Alvo Dumbledore", "c": "Harry Potter e o Prisioneiro de Azkaban, filme"}, {"t": "Um homem pode ser destruído, mas não derrotado.", "a": "Ernest Hemingway", "c": "O Velho e o Mar"}, {"t": "A melhor forma de descobrir se você pode confiar em alguém é confiar.", "a": "Ernest Hemingway", "c": "Carta, 1955"}, {"t": "O segredo da mudança é focar toda a energia não em lutar contra o velho, mas em construir o novo.", "a": "Dan Millman", "c": "O Caminho do Guerreiro Pacífico, fala de Sócrates"}, {"t": "Todos pensam em mudar o mundo, mas ninguém pensa em mudar a si mesmo.", "a": "Liev Tolstói", "c": "atribuída"}, {"t": "Os dois guerreiros mais poderosos são a paciência e o tempo.", "a": "Liev Tolstói", "c": "Guerra e Paz"}, {"t": "Quanto mais difícil a vitória, maior a felicidade em vencer.", "a": "Pelé", "c": "atribuída"}, {"t": "O sucesso não é acidente. É trabalho duro, perseverança, aprendizado, estudo, sacrifício e, acima de tudo, amor pelo que se faz.", "a": "Pelé", "c": "atribuída"}, {"t": "Tudo é prática.", "a": "Pelé", "c": "atribuída"}, {"t": "A vontade de se preparar tem que ser maior que a vontade de vencer.", "a": "Bernardinho", "c": "Transformando Suor em Ouro"}, {"t": "O talento sem trabalho não leva a lugar nenhum.", "a": "Bernardinho", "c": "Transformando Suor em Ouro, paráfrase"}, {"t": "Eu odiei cada minuto do treino, mas disse: não desista. Sofra agora e viva o resto da vida como campeão.", "a": "Muhammad Ali", "c": "atribuída"}, {"t": "Campeões não são feitos em academias. São feitos de algo que têm dentro: um desejo, um sonho, uma visão.", "a": "Muhammad Ali", "c": "atribuída"}, {"t": "Não conte os dias; faça os dias contarem.", "a": "Muhammad Ali", "c": "atribuída"}, {"t": "Flutue como uma borboleta, ferroe como uma abelha.", "a": "Muhammad Ali", "c": "1964, criada com Drew Bundini Brown"}, {"t": "Mentalidade Mamba: tentar ser a melhor versão de si mesmo, todos os dias.", "a": "Kobe Bryant", "c": "The Mamba Mentality, paráfrase"}, {"t": "Se você tem medo de falhar, provavelmente vai falhar.", "a": "Kobe Bryant", "c": "atribuída"}, {"t": "Descanse no fim, não no meio.", "a": "Kobe Bryant", "c": "atribuída"}, {"t": "O trabalho duro supera o talento quando o talento não trabalha duro.", "a": "Tim Notke", "c": "técnico de basquete, popularizada por Kevin Durant"}, {"t": "Esvazie sua mente. Seja água, meu amigo.", "a": "Bruce Lee", "c": "Entrevista, 1971"}, {"t": "Não tema o homem que praticou 10 mil chutes uma vez; tema o homem que praticou um chute 10 mil vezes.", "a": "Bruce Lee", "c": "atribuída"}, {"t": "Absorva o que é útil, descarte o que não é, acrescente o que é seu.", "a": "Bruce Lee", "c": "O Tao do Jeet Kune Do, paráfrase"}, {"t": "Saber não basta; é preciso aplicar. Querer não basta; é preciso fazer.", "a": "Bruce Lee", "c": "atribuída, ecoando Goethe"}, {"t": "Eu não tenho medo de perder. Tenho medo de não dar tudo.", "a": "Rafael Nadal", "c": "paráfrase de entrevistas"}, {"t": "Aceitar as dificuldades é parte do caminho.", "a": "Rafael Nadal", "c": "Rafa, paráfrase"}, {"t": "Você não pode colocar limite em nada. Quanto mais sonha, mais longe chega.", "a": "Michael Phelps", "c": "atribuída"}, {"t": "Não quero ser o próximo Mark Spitz. Quero ser o primeiro Michael Phelps.", "a": "Michael Phelps", "c": "entrevista"}, {"t": "Eu treinei quatro anos para correr nove segundos.", "a": "Usain Bolt", "c": "atribuída"}, {"t": "Vencer não é tudo, mas querer vencer é.", "a": "Vince Lombardi", "c": "atribuída"}, {"t": "A perfeição não é alcançável, mas, se a perseguirmos, podemos alcançar a excelência.", "a": "Vince Lombardi", "c": "atribuída"}, {"t": "O preço do sucesso é trabalho duro, dedicação e determinação.", "a": "Vince Lombardi", "c": "atribuída"}, {"t": "Você erra 100% dos arremessos que não dá.", "a": "Wayne Gretzky", "c": "1983"}, {"t": "Vou aonde o disco vai estar, não onde ele esteve.", "a": "Wayne Gretzky", "c": "citando o pai, Walter"}, {"t": "O jogo tem altos e baixos, mas você nunca pode perder o foco dos seus objetivos.", "a": "Michael Jordan", "c": "atribuída"}, {"t": "Eu não penso nos recordes. Penso no próximo jogo.", "a": "Tom Brady", "c": "paráfrase de entrevistas"}, {"t": "Qual é meu anel favorito? O próximo.", "a": "Tom Brady", "c": "entrevista, 2014"}, {"t": "Campeões continuam jogando até acertarem.", "a": "Billie Jean King", "c": "atribuída"}, {"t": "Pressão é um privilégio.", "a": "Billie Jean King", "c": "título do livro"}, {"t": "O sucesso é a soma de pequenos esforços repetidos dia após dia.", "a": "Robert Collier", "c": "atribuída"}, {"t": "Se você quer ir rápido, vá sozinho. Se quer ir longe, vá acompanhado.", "a": "Provérbio africano", "c": ""}, {"t": "Cair sete vezes, levantar oito.", "a": "Provérbio japonês", "c": ""}, {"t": "Kaizen: melhoria contínua, um pouco por dia.", "a": "Filosofia japonesa", "c": "Toyota"}, {"t": "Mar calmo nunca fez bom marinheiro.", "a": "Provérbio inglês", "c": ""}, {"t": "O melhor momento para plantar uma árvore foi há 20 anos. O segundo melhor é agora.", "a": "Provérbio chinês", "c": ""}, {"t": "Água mole em pedra dura, tanto bate até que fura.", "a": "Provérbio popular", "c": "Ovídio, A Arte de Amar"}, {"t": "Não é sobre o quanto você bate. É sobre o quanto aguenta apanhar e continuar seguindo em frente.", "a": "Rocky Balboa", "c": "Rocky Balboa, 2006"}, {"t": "Cada passo, cada soco, cada round.", "a": "Rocky Balboa", "c": "Creed, paráfrase"}, {"t": "Faça ou não faça. Tentativa não há.", "a": "Mestre Yoda", "c": "Star Wars: O Império Contra-Ataca"}, {"t": "O medo é o caminho para o lado sombrio.", "a": "Mestre Yoda", "c": "Star Wars: A Ameaça Fantasma"}, {"t": "O maior professor, o fracasso é.", "a": "Mestre Yoda", "c": "Star Wars: Os Últimos Jedi"}, {"t": "Que a Força esteja com você.", "a": "Star Wars", "c": "1977"}, {"t": "Ontem é história, amanhã é um mistério, mas hoje é uma dádiva. Por isso se chama presente.", "a": "Mestre Oogway", "c": "Kung Fu Panda"}, {"t": "Não há acidentes.", "a": "Mestre Oogway", "c": "Kung Fu Panda"}, {"t": "Continue a nadar.", "a": "Dory", "c": "Procurando Nemo"}, {"t": "Hakuna Matata: sem preocupações.", "a": "Timão e Pumba", "c": "O Rei Leão"}, {"t": "O passado pode doer. Mas você pode fugir dele ou aprender com ele.", "a": "Rafiki", "c": "O Rei Leão"}, {"t": "Lembre-se de quem você é.", "a": "Mufasa", "c": "O Rei Leão"}, {"t": "Ao infinito e além!", "a": "Buzz Lightyear", "c": "Toy Story"}, {"t": "Qualquer um pode cozinhar.", "a": "Chef Gusteau", "c": "Ratatouille"}, {"t": "Nem todo mundo pode se tornar um grande artista, mas um grande artista pode vir de qualquer lugar.", "a": "Anton Ego", "c": "Ratatouille"}, {"t": "Com grandes poderes vêm grandes responsabilidades.", "a": "Tio Ben", "c": "Homem-Aranha"}, {"t": "Por que caímos? Para aprender a nos levantar.", "a": "Thomas Wayne / Alfred", "c": "Batman Begins"}, {"t": "Não é o que somos por dentro, mas o que fazemos que nos define.", "a": "Rachel Dawes", "c": "Batman Begins"}, {"t": "Ou você morre herói, ou vive o bastante para se tornar o vilão.", "a": "Harvey Dent", "c": "Batman: O Cavaleiro das Trevas"}, {"t": "A vida é como uma caixa de chocolates: você nunca sabe o que vai encontrar.", "a": "Forrest Gump", "c": "Forrest Gump"}, {"t": "Ocupe-se em viver ou ocupe-se em morrer.", "a": "Andy Dufresne", "c": "Um Sonho de Liberdade"}, {"t": "A esperança é uma coisa boa, talvez a melhor das coisas.", "a": "Andy Dufresne", "c": "Um Sonho de Liberdade"}, {"t": "O que fazemos na vida ecoa na eternidade.", "a": "Maximus", "c": "Gladiador"}, {"t": "Nunca deixe ninguém te dizer que você não pode fazer algo. Nem mesmo eu.", "a": "Chris Gardner", "c": "À Procura da Felicidade"}, {"t": "Se você tem um sonho, tem que protegê-lo.", "a": "Chris Gardner", "c": "À Procura da Felicidade"}, {"t": "Carpe diem. Aproveitem o dia, rapazes. Tornem suas vidas extraordinárias.", "a": "John Keating", "c": "Sociedade dos Poetas Mortos"}, {"t": "Não entre gentilmente nessa boa noite.", "a": "Professor Brand", "c": "Interestelar, citando Dylan Thomas"}, {"t": "Nós vamos encontrar um jeito. Sempre encontramos.", "a": "Cooper", "c": "Interestelar"}, {"t": "Grandes coisas têm pequenos começos.", "a": "David", "c": "Prometheus"}, {"t": "Acredite.", "a": "Ted Lasso", "c": "Ted Lasso"}, {"t": "Seja curioso, não crítico.", "a": "Ted Lasso", "c": "Ted Lasso"}, {"t": "Seja um peixinho dourado: o animal mais feliz do mundo, com memória de dez segundos.", "a": "Ted Lasso", "c": "Ted Lasso"}, {"t": "Vencedores não dão desculpas quando o outro lado joga o jogo.", "a": "Harvey Specter", "c": "Suits"}, {"t": "Quando estiver encurralado contra a parede, derrube a parede.", "a": "Harvey Specter", "c": "Suits"}, {"t": "O inverno está chegando.", "a": "Casa Stark", "c": "Game of Thrones"}, {"t": "Ser ruim em algo é o primeiro passo para ser meio bom em algo.", "a": "Jake, o Cão", "c": "Hora de Aventura"}, {"t": "Às vezes a vida é como um túnel escuro. Mas, se você continuar andando, chegará a um lugar melhor.", "a": "Tio Iroh", "c": "Avatar: A Lenda de Aang"}, {"t": "O orgulho não é o oposto da vergonha, mas sua fonte.", "a": "Tio Iroh", "c": "Avatar: A Lenda de Aang"}, {"t": "Paciência, você deve ter, meu jovem padawan.", "a": "Mestre Yoda", "c": "Star Wars"}, {"t": "Eu sou inevitável.", "a": "Thanos", "c": "Vingadores: Ultimato"}, {"t": "Parte da jornada é o fim.", "a": "Tony Stark", "c": "Vingadores: Ultimato"}, {"t": "Eu poderia fazer isso o dia todo.", "a": "Steve Rogers", "c": "Capitão América: O Primeiro Vingador"}, {"t": "Um sonho não se torna realidade por mágica; leva suor, determinação e trabalho duro.", "a": "Colin Powell", "c": "atribuída"}, {"t": "Wax on, wax off.", "a": "Sr. Miyagi", "c": "Karatê Kid"}, {"t": "O segredo é o equilíbrio. Equilíbrio no karatê, equilíbrio na vida.", "a": "Sr. Miyagi", "c": "Karatê Kid, paráfrase"}, {"t": "Venha comigo se quiser viver.", "a": "O Exterminador", "c": "O Exterminador do Futuro 2"}, {"t": "Eu voltarei.", "a": "O Exterminador", "c": "O Exterminador do Futuro"}, {"t": "Coragem não é ter força para continuar; é continuar quando não se tem força.", "a": "Napoleão Bonaparte", "c": "atribuída"}, {"t": "Sempre há uma escolha.", "a": "Morpheus", "c": "Matrix, paráfrase"}, {"t": "Há uma diferença entre conhecer o caminho e percorrer o caminho.", "a": "Morpheus", "c": "Matrix"}, {"t": "Liberte sua mente.", "a": "Morpheus", "c": "Matrix"}, {"t": "Ninguém pode voltar e começar de novo, mas qualquer um pode começar hoje e fazer um novo fim.", "a": "Carl Bard", "c": "frequentemente atribuída a Chico Xavier"}, {"t": "Tudo o que você precisa já está dentro de você.", "a": "Po", "c": "Kung Fu Panda, sobre o Pergaminho do Dragão"}, {"t": "Não existe ingrediente secreto. É só você.", "a": "Sr. Ping", "c": "Kung Fu Panda"}, {"t": "Se você quer ver o arco-íris, tem que aguentar a chuva.", "a": "Dolly Parton", "c": "atribuída"}, {"t": "Ohana quer dizer família. Família quer dizer nunca abandonar ou esquecer.", "a": "Lilo", "c": "Lilo & Stitch"}, {"t": "Às vezes o caminho certo não é o mais fácil.", "a": "Avó Willow", "c": "Pocahontas"}, {"t": "A flor que desabrocha na adversidade é a mais rara e bela de todas.", "a": "Imperador", "c": "Mulan"}, {"t": "Tudo o que você precisa é de fé, confiança e um pouquinho de pó mágico.", "a": "Peter Pan", "c": "Peter Pan"}, {"t": "O que importa não é a força do cão na luta, mas a força da luta no cão.", "a": "Ditado", "c": "frequentemente atribuído a Mark Twain"}, {"t": "Sou um vencedor, porque nunca desisti.", "a": "Rocky Balboa", "c": "Rocky, paráfrase"}, {"t": "Ninguém vai bater tão forte quanto a vida.", "a": "Rocky Balboa", "c": "Rocky Balboa, 2006"}, {"t": "Às vezes você precisa ir longe para descobrir o que está perto.", "a": "Ditado", "c": "popular"}, {"t": "Organize sua vida em torno do que importa.", "a": "Greg McKeown", "c": "Essencialismo, paráfrase"}, {"t": "Tempo não se acha; tempo se faz.", "a": "Ditado popular", "c": ""}, {"t": "A constância vence o talento.", "a": "Ditado popular", "c": ""}, {"t": "Um dia ou dia um: você decide.", "a": "Ditado popular", "c": "de origem incerta"}, {"t": "Ação gera clareza.", "a": "Ditado de empreendedores", "c": ""}, {"t": "A motivação te faz começar; o hábito te faz continuar.", "a": "Jim Ryun", "c": "atribuída"}, {"t": "O sucesso é ir de fracasso em fracasso sem perder o entusiasmo.", "a": "Ditado", "c": "frequentemente atribuído a Churchill"}, {"t": "Não espere por oportunidades extraordinárias; agarre ocasiões comuns e torne-as grandes.", "a": "Orison Swett Marden", "c": "atribuída"}, {"t": "A excelência é a gradual consequência de sempre se esforçar para fazer melhor.", "a": "Pat Riley", "c": "atribuída"}, {"t": "Faça hoje o que outros não querem e amanhã viverá como outros não podem.", "a": "Jerry Rice", "c": "atribuída"}, {"t": "O descanso faz parte do treino.", "a": "Ditado esportivo", "c": ""}, {"t": "Quem tem paciência terá o que deseja.", "a": "Benjamin Franklin", "c": "Almanaque do Pobre Ricardo"}, {"t": "Um investimento em conhecimento paga os melhores juros.", "a": "Benjamin Franklin", "c": "O Caminho da Riqueza"}, {"t": "Diga-me e eu esqueço. Ensina-me e eu lembro. Envolva-me e eu aprendo.", "a": "Provérbio", "c": "frequentemente atribuído a Franklin"}, {"t": "Bem feito é melhor que bem dito.", "a": "Benjamin Franklin", "c": "Almanaque do Pobre Ricardo"}, {"t": "Pequenas despesas: cuidado com elas; um pequeno vazamento afunda um grande navio.", "a": "Benjamin Franklin", "c": "O Caminho da Riqueza"}, {"t": "A energia e a persistência conquistam todas as coisas.", "a": "Benjamin Franklin", "c": "atribuída"}, {"t": "Se você está no caminho certo e continua andando, em algum momento vai progredir.", "a": "Barack Obama", "c": "atribuída"}, {"t": "A mudança não acontece de cima para baixo; acontece de baixo para cima.", "a": "Barack Obama", "c": "atribuída"}, {"t": "Mantenha o foco no essencial e elimine o resto.", "a": "Greg McKeown", "c": "Essencialismo, paráfrase"}, {"t": "Durma: o sono é a ferramenta de desempenho mais subestimada.", "a": "Greg McKeown", "c": "Essencialismo, paráfrase"}, {"t": "Diga não ao bom para dizer sim ao ótimo.", "a": "Greg McKeown", "c": "Essencialismo, paráfrase"}, {"t": "O sucesso de um dia está nos pequenos hábitos que você repete.", "a": "James Clear", "c": "Hábitos Atômicos, paráfrase"}, {"t": "Ambiente é a mão invisível que molda o comportamento.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "Metas servem para definir a direção; sistemas, para fazer progresso.", "a": "James Clear", "c": "Hábitos Atômicos"}, {"t": "O que pode ser medido pode ser melhorado.", "a": "Ditado de gestão", "c": "atribuído a Peter Drucker"}, {"t": "O trabalho dignifica o homem.", "a": "Max Weber", "c": "ideia associada a A Ética Protestante"}, {"t": "A sorte segue a coragem.", "a": "Virgílio", "c": "Eneida"}, {"t": "A fortuna favorece os audazes.", "a": "Virgílio", "c": "Eneida"}, {"t": "Festina lente: apressa-te devagar.", "a": "Augusto", "c": "via Suetônio"}, {"t": "Vim, vi, venci.", "a": "Júlio César", "c": "47 a.C."}, {"t": "A sorte está lançada.", "a": "Júlio César", "c": "Travessia do Rubicão"}, {"t": "O homem que move montanhas começa carregando pequenas pedras.", "a": "Provérbio chinês", "c": ""}, {"t": "A disciplina é a mãe do êxito.", "a": "Ésquilo", "c": "atribuída"}, {"t": "Nada em excesso.", "a": "Inscrição do Templo de Delfos", "c": ""}, {"t": "Ninguém se banha duas vezes no mesmo rio.", "a": "Heráclito", "c": "Fragmentos"}, {"t": "A única constante é a mudança.", "a": "Heráclito", "c": "paráfrase"}, {"t": "Riqueza é a capacidade de viver plenamente a vida.", "a": "Henry David Thoreau", "c": "atribuída"}, {"t": "Fui para a floresta porque queria viver deliberadamente.", "a": "Henry David Thoreau", "c": "Walden"}, {"t": "O que está atrás de nós e o que está à nossa frente são pequenos perto do que está dentro de nós.", "a": "Henry S. Haskins", "c": "Meditations in Wall Street, frequentemente atribuída a Emerson"}, {"t": "Faça a coisa que você teme, e a morte do medo é certa.", "a": "Ralph Waldo Emerson", "c": "atribuída"}, {"t": "O homem é aquilo que ele pensa o dia inteiro.", "a": "Ralph Waldo Emerson", "c": "atribuída"}, {"t": "Comece onde você está. Use o que você tem. Faça o que você pode.", "a": "Arthur Ashe", "c": "atribuída"}, {"t": "Um campeão é alguém que se levanta quando não consegue.", "a": "Jack Dempsey", "c": "atribuída"}, {"t": "Na adversidade, uns desistem; outros batem recordes.", "a": "Ayrton Senna", "c": "atribuída"}, {"t": "Você nunca sabe a força que tem até que ser forte seja a única opção.", "a": "Bob Marley", "c": "atribuída"}, {"t": "Amanhã é sempre o dia mais ocupado da semana.", "a": "Provérbio espanhol", "c": ""}, {"t": "Quem quer faz; quem não quer manda.", "a": "Provérbio popular", "c": ""}, {"t": "Devagar se vai ao longe.", "a": "Provérbio popular", "c": ""}, {"t": "De grão em grão, a galinha enche o papo.", "a": "Provérbio popular", "c": ""}, {"t": "Mais vale um pássaro na mão do que dois voando.", "a": "Provérbio popular", "c": ""}, {"t": "O apressado come cru.", "a": "Provérbio popular", "c": ""}, {"t": "Quem não arrisca não petisca.", "a": "Provérbio popular", "c": ""}, {"t": "Deus ajuda quem cedo madruga.", "a": "Provérbio popular", "c": ""}, {"t": "Não deixe para amanhã o que você pode fazer hoje.", "a": "Provérbio popular", "c": "também atribuído a Franklin"}, {"t": "Uma andorinha só não faz verão.", "a": "Provérbio popular", "c": "Aristóteles, Ética a Nicômaco"}, {"t": "O hábito faz o monge.", "a": "Provérbio popular", "c": ""}, {"t": "Pense como um vencedor, treine como um campeão.", "a": "Ditado esportivo", "c": ""}, {"t": "Vencer a si mesmo é a maior das vitórias.", "a": "Platão", "c": "atribuída"}, {"t": "A coragem é saber o que não temer.", "a": "Platão", "c": "atribuída"}, {"t": "O princípio é a parte mais importante do trabalho.", "a": "Platão", "c": "A República"}, {"t": "Minha vida foi cheia de terríveis desgraças, a maioria das quais nunca aconteceu.", "a": "Michel de Montaigne", "c": "atribuída"}, {"t": "A verdadeira generosidade para com o futuro consiste em dar tudo ao presente.", "a": "Albert Camus", "c": "O Homem Revoltado"}, {"t": "Escolha um trabalho que você ama e não terá que trabalhar um dia sequer.", "a": "Provérbio", "c": "frequentemente atribuído a Confúcio"}, {"t": "Exija muito de si e espere pouco dos outros.", "a": "Confúcio", "c": "Analectos, paráfrase"}, {"t": "Nossa maior glória não está em nunca cair, mas em levantar cada vez que caímos.", "a": "Oliver Goldsmith", "c": "frequentemente atribuída a Confúcio"}, {"t": "O sábio é aquele que conhece os limites da própria ignorância.", "a": "Sócrates", "c": "paráfrase da Apologia"}, {"t": "Só sei que nada sei.", "a": "Sócrates", "c": "paráfrase da Apologia"}, {"t": "A arte da guerra: a vitória é decidida antes da batalha.", "a": "Sun Tzu", "c": "A Arte da Guerra, paráfrase"}, {"t": "Conheça o inimigo e a si mesmo, e não temerá o resultado de cem batalhas.", "a": "Sun Tzu", "c": "A Arte da Guerra"}, {"t": "No meio do caos, há também oportunidade.", "a": "Sun Tzu", "c": "A Arte da Guerra"}, {"t": "Oportunidades se multiplicam à medida que são agarradas.", "a": "Sun Tzu", "c": "A Arte da Guerra"}, {"t": "Se o seu plano é para um ano, plante arroz; para dez, plante árvores; para cem, eduque pessoas.", "a": "Provérbio chinês", "c": "atribuído a Guan Zhong"}, {"t": "Você não pode controlar o vento, mas pode ajustar as velas.", "a": "Provérbio", "c": "de origem incerta"}];
const DN = ["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const DS = ["dom","seg","ter","qua","qui","sex","sáb"];
const MN = ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
const CATS = {mercado:{nome:"Trabalho / Mercado"},estudo:{nome:"Estudo / Leitura"},saude:{nome:"Saúde / Movimento"},conteudo:{nome:"Conteúdo"},casa:{nome:"Casa"},revisao:{nome:"Revisões"},pessoal:{nome:"Pessoal / Descanso"}};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const pad = n => String(n).padStart(2,"0");
const key = d => d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parse = k => { const [y,m,d] = k.split("-").map(Number); return new Date(y,m-1,d); };
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const monday = d => addDays(d, -((d.getDay()+6)%7));
const today0 = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
const toMin = h => { const [a,b] = h.split(":").map(Number); return a*60+b; };
const toHM = m => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m/60)) + ":" + pad(m%60); };
const uid = () => "b" + Math.random().toString(36).slice(2,9);

const CX = window.capacitorExports || null;
const isNative = !!(CX && CX.Capacitor && CX.Capacitor.isNativePlatform());
const LN = isNative && window.capacitorLocalNotifications ? capacitorLocalNotifications.LocalNotifications : null;
const PR = isNative && window.capacitorPreferences ? capacitorPreferences.Preferences : null;
const FSM = window.capacitorFilesystem || window.capacitorFilesystemPluginCapacitor || null;
const FS = isNative && FSM ? FSM.Filesystem : null;
const SH = isNative && window.capacitorShare ? capacitorShare.Share : null;

let S = null;
let view = "inicio", sub = null, dDay = today0(), wMon = monday(today0()), mRef = new Date(today0().getFullYear(), today0().getMonth(), 1), eDay = 1;

/* ---------- armazenamento local ---------- */
const KEY = "kairoz-v1";
let saveT = null;
function persist(now){
  clearTimeout(saveT);
  const run = () => {
    const txt = JSON.stringify(S);
    try { localStorage.setItem(KEY, txt); } catch(e) {}
    if (PR) PR.set({ key: KEY, value: txt }).catch(()=>{});
    syncWidget(); if (typeof casalPub === "function") casalPub(); if (typeof syAgendar === "function") syAgendar();
  };
  if (now) run(); else saveT = setTimeout(run, 300);
}
async function load(){
  let txt = null;
  if (PR) { try { const r = await PR.get({ key: KEY }); txt = r && r.value; } catch(e) {} }
  if (!txt) { try { txt = localStorage.getItem(KEY); } catch(e) {} }
  if (txt) { try { S = JSON.parse(txt); } catch(e) { S = null; } }
}
function blank(){ return { config: null, months: {}, dias: {}, logs: { reg: {} }, meta: { lastBackup: null } }; }

/* ---------- modelos de rotina ---------- */
function B(ini, fim, titulo, cat, flags){
  const b = { id: uid(), ini, fim, titulo, cat };
  for (const f of (flags||"").split(",").filter(Boolean)) {
    if (f === "n") b.notif = true;
    else if (f === "l") b.livre = true;
    else if (f === "o") b.opcional = true;
    else if (f.startsWith("m:")) b.meta = f.slice(2);
  }
  return b;
}
function fromSpec(spec){
  // spec: {dias: {"1-5": [...]} } onde cada item é [ini,fim,titulo,cat,flags,diasOpcionais]
  const semana = [[],[],[],[],[],[],[]];
  for (const [range, items] of Object.entries(spec)) {
    const days = range.split(",").flatMap(r => { const [a,b] = r.split("-").map(Number); const out=[]; for (let i=a;i<=(b??a);i++) out.push(i%7); return out; });
    for (const d of days) for (const it of items) {
      if (it[5] && !it[5].includes(d)) continue;
      if (it[3] === "pessoal") continue; // rotina básica (café, banho, refeições, dormir) fica por conta da pessoa
      semana[d].push(B(it[0], it[1], it[2], it[3], it[4]));
    }
  }
  semana.forEach(l => l.sort((a,b)=>a.ini.localeCompare(b.ini)));
  return semana;
}
const MANHA = (h) => {
  const a = toMin(h);
  return [[h,toHM(a+20),"Alongamento + meditação","saude"],[toHM(a+20),toHM(a+60),"Leitura","estudo"]];
};
const MODELOS = [
  { id:"trader", nome:"Trader", desc:"Pré-mercado, pregão, estudo de replay e revisões semanais.",
    metas:[{nome:"Treino",alvo:3},{nome:"Estudo",alvo:5},{nome:"Revisões",alvo:2}],
    spec:{
      "1-5":[...MANHA("05:30"),["06:45","08:30","Banho, café da manhã e folga","pessoal","l"],["08:45","10:00","Pré-mercado: marcações e notícias","mercado","n"],["10:00","13:00","Pregão","mercado","m:Trabalho"],["13:00","14:00","Almoço","pessoal"],["14:00","15:00","Estudo: replay e curso","estudo","m:Estudo,n"],["15:00","15:30","Diário de operações","revisao"],["17:30","18:30","Treino","saude","m:Treino,n",[1,3,5]],["19:00","19:45","Jantar","pessoal"],["20:30","21:00","Preparar gráficos do dia seguinte","mercado"],["21:30","22:15","Desligar telas","pessoal"],["22:15","22:15","Dormir","pessoal"]],
      "6":[...MANHA("06:30"),["09:00","10:30","Revisão semanal das operações","revisao","m:Revisões,n"],["10:30","22:00","Livre","pessoal","l"]],
      "0":[...MANHA("06:30"),["09:00","10:00","Revisão financeira e planejamento","revisao","m:Revisões,n"],["10:00","19:30","Livre","pessoal","l"],["20:00","20:30","Preparar a semana","mercado"],["22:15","22:15","Dormir","pessoal"]]
    }},
  { id:"comercial", nome:"Horário comercial (9h–18h)", desc:"Trabalho fixo, treino de manhã e estudo à noite duas vezes por semana.",
    metas:[{nome:"Treino",alvo:3},{nome:"Estudo",alvo:2},{nome:"Planejamento",alvo:1}],
    spec:{
      "1-5":[["06:30","06:45","Café e hidratação","pessoal"],["06:45","07:30","Treino","saude","m:Treino,n",[1,3,5]],["06:45","07:05","Alongamento","saude","",[2,4]],["07:30","08:30","Banho e café da manhã","pessoal"],["09:00","12:00","Trabalho","mercado","n"],["12:00","13:00","Almoço","pessoal"],["13:00","18:00","Trabalho","mercado"],["19:00","19:45","Jantar","pessoal"],["20:00","21:00","Estudo","estudo","m:Estudo,n",[2,4]],["20:00","21:30","Tempo livre","pessoal","l",[1,3,5]],["22:00","22:45","Leitura e desligar telas","estudo"],["23:00","23:00","Dormir","pessoal"]],
      "6":[["08:00","08:30","Café da manhã","pessoal"],["09:00","10:00","Atividade física ao ar livre","saude","o"],["10:00","22:00","Livre","pessoal","l"]],
      "0":[["08:00","08:30","Café da manhã","pessoal"],["08:30","18:00","Livre","pessoal","l"],["18:00","18:30","Planejamento da semana","revisao","m:Planejamento,n"],["23:00","23:00","Dormir","pessoal"]]
    }},
  { id:"estudante", nome:"Estudante", desc:"Aulas de manhã, estudo à tarde e treino três vezes por semana.",
    metas:[{nome:"Estudo",alvo:5},{nome:"Treino",alvo:3},{nome:"Revisão",alvo:1}],
    spec:{
      "1-5":[["06:30","07:00","Café da manhã","pessoal"],["07:00","12:00","Aulas","estudo","n"],["12:00","13:00","Almoço","pessoal"],["13:00","14:00","Descanso","pessoal","l"],["14:00","16:30","Estudo e exercícios","estudo","m:Estudo,n"],["17:00","18:00","Treino","saude","m:Treino,n",[2,4]],["19:00","19:45","Jantar","pessoal"],["20:00","21:30","Tempo livre","pessoal","l"],["21:45","22:30","Leitura","estudo"],["22:30","22:30","Dormir","pessoal"]],
      "6":[["08:00","08:30","Café da manhã","pessoal"],["09:00","10:00","Treino","saude","m:Treino,n"],["10:30","12:00","Revisão da semana","revisao","m:Revisão"],["12:00","22:00","Livre","pessoal","l"]],
      "0":[["08:30","09:00","Café da manhã","pessoal"],["09:00","20:00","Livre","pessoal","l"],["20:00","20:30","Organizar a semana","revisao"],["22:30","22:30","Dormir","pessoal"]]
    }},
  { id:"homeoffice", nome:"Home office equilibrado", desc:"Blocos de foco, pausas, treino no almoço e noites livres.",
    metas:[{nome:"Foco profundo",alvo:10},{nome:"Treino",alvo:3},{nome:"Planejamento",alvo:1}],
    spec:{
      "1-5":[...MANHA("06:30"),["07:45","08:45","Banho e café da manhã","pessoal"],["09:00","11:00","Foco profundo","mercado","m:Foco profundo,n"],["11:00","12:00","Reuniões e e-mails","mercado"],["12:00","13:00","Treino","saude","m:Treino,n",[1,3,5]],["12:00","13:00","Caminhada","saude","",[2,4]],["13:00","14:00","Almoço","pessoal"],["14:00","16:00","Foco profundo","mercado","m:Foco profundo,n"],["16:00","17:30","Tarefas e fechamento do dia","mercado"],["17:30","22:00","Livre","pessoal","l"],["22:00","22:45","Desligar telas","pessoal"],["22:45","22:45","Dormir","pessoal"]],
      "6":[["08:00","08:30","Café da manhã","pessoal"],["08:30","22:00","Livre","pessoal","l"]],
      "0":[["08:00","08:30","Café da manhã","pessoal"],["08:30","18:00","Livre","pessoal","l"],["18:00","18:30","Planejamento da semana","revisao","m:Planejamento,n"],["22:45","22:45","Dormir","pessoal"]]
    }}
];
function newConfig(semana, metas, extras){
  return { semana, extras: extras || [], metas, registros: [], limiar: 80, inicio: key(today0()), notif: { on: true, min: 10, hora: true }, usuario: "" };
}
function fromWizard(w){
  const semana = [[],[],[],[],[],[],[]];
  const metas = [];
  const acorda = toMin(w.acorda);
  for (let d = 0; d < 7; d++) {
    const L = semana[d]; let t = acorda + 15; // deixa um tempo livre ao acordar
    if (w.med) { L.push(B(toHM(t), toHM(t+20), "Alongamento + meditação", "saude")); t += 20; }
    if (w.leit) { L.push(B(toHM(t), toHM(t+30), "Leitura", "estudo")); t += 30; }
    if (w.trabD.includes(d)) {
      const i = toMin(w.trabI), f = toMin(w.trabF);
      if (i < 720 && f > 780) { L.push(B(w.trabI, "12:00", "Trabalho", "mercado", "n")); L.push(B("13:00", w.trabF, "Trabalho", "mercado")); }
      else L.push(B(w.trabI, w.trabF, "Trabalho", "mercado", "n"));
    }
    if (w.treD.includes(d)) L.push(B(w.treH, toHM(toMin(w.treH)+w.treM), "Treino", "saude", "m:Treino,n"));
    if (w.estD.includes(d)) L.push(B(w.estH, toHM(toMin(w.estH)+w.estM), "Estudo", "estudo", "m:Estudo,n"));
    if (w.plan && d === 0) L.push(B("18:00", "18:30", "Planejamento da semana", "revisao", "m:Planejamento,n"));
    L.sort((a,b)=>a.ini.localeCompare(b.ini));
  }
  if (w.treD.length) metas.push({ nome: "Treino", alvo: w.treD.length });
  if (w.estD.length) metas.push({ nome: "Estudo", alvo: w.estD.length });
  if (w.plan) metas.push({ nome: "Planejamento", alvo: 1 });
  return newConfig(semana, metas);
}
const BASICO = /^(caf[eé]|banho|almo[cç]o|jantar|desligar telas|dormir|livre|tempo livre|noite livre|folga|descanso)/i;
function blocosBasicos(){ const out = []; S.config.semana.forEach((day, wd) => day.forEach(b => { if (BASICO.test(b.titulo.trim())) out.push(b); })); return out; }

/* ---------- regras da rotina ---------- */
function itemsFor(d){
  const ov = S.dias && S.dias[key(d)];
  if (ov) return clone(ov.lista).sort((a,b) => a.ini.localeCompare(b.ini));
  return baseItems(d);
}
function periodoDe(d){ const k = key(d), c = S.config; for (const p of (c.periodos || [])) { if (k >= p.de && k <= p.ate) { const m = (c.modelos || []).find(x => x.id === p.mod); if (m) return { p, m }; } } return null; }
/* repetição de cada atividade: toda semana (padrão), a cada 2 semanas ou uma vez por mês */
const NTH = { 1: "1ª", 2: "2ª", 3: "3ª", 4: "4ª", "-1": "última" };
function ocorre(b, d){
  const r = b.rep || "semanal";
  if (r === "quinzenal") { if (!b.ref) return true; const w = Math.round((monday(d) - monday(parse(b.ref))) / (7 * 86400000)); return Math.abs(w) % 2 === 0; }
  if (r === "mensal") { const n = +(b.nth || 1), dia = d.getDate(); return n === -1 ? dia + 7 > monthDays(d) : Math.ceil(dia / 7) === n; }
  return true;
}
function repTxt(b, wd){
  const r = b.rep || "semanal";
  if (r === "quinzenal") return "a cada 2 semanas";
  if (r === "mensal") return (NTH[String(b.nth || 1)] || "1ª") + " " + (wd !== undefined ? DN[wd] : "vez") + " do mês";
  return "";
}
function aplicaRep(list, d){
  list = list.filter(b => ocorre(b, d));
  for (const b of list.slice()) if (b.substitui) list = list.filter(x => x === b || x.titulo !== b.substitui);
  return list;
}
function baseItems(d){
  const c = S.config, wd = d.getDay(), pm = periodoDe(d);
  let list = aplicaRep(clone((pm ? pm.m.semana : c.semana)[wd] || []), d);
  if (pm) return list.sort((a,b) => a.ini.localeCompare(b.ini));
  for (const x of (c.extras || [])) {
    if (x.dia !== wd) continue;
    if (x.quinzenal) { const diff = Math.round((d - parse(x.quinzenal)) / 86400000); if (diff < 0 || (diff / 7) % 2 !== 0) continue; }
    if (x.substitui) list = list.filter(b => b.titulo !== x.substitui);
    list.push(clone(x));
  }
  return list.sort((a,b) => a.ini.localeCompare(b.ini));
}
const counts = b => !b.livre && !b.opcional;
function doneSet(d){ const k = key(d); const m = S.months[k.slice(0,7)]; return new Set((m && m.c && m.c[k]) || []); }
function markTime(d, id){ const k = key(d), m = S.months[k.slice(0,7)]; return m && m.t && m.t[k] && m.t[k][id]; }
function dayStats(d){
  const items = itemsFor(d), done = doneSet(d), c = items.filter(counts);
  const n = c.filter(b => done.has(b.id)).length;
  return { total: c.length, done: n, pct: c.length ? n / c.length : 0, any: done.size > 0, items, set: done };
}
function dayOnTime(d){ // só marcações feitas no próprio dia contam para a sequência
  const k = key(d), items = itemsFor(d).filter(counts), done = doneSet(d);
  if (!items.length) return { neutral: true, ok: false };
  const n = items.filter(b => { if (!done.has(b.id)) return false; const ts = markTime(d, b.id); return !ts || key(new Date(ts)) === k; }).length;
  return { neutral: false, ok: n / items.length >= (S.config.limiar || 80) / 100 };
}
function rangeStats(start, days){
  let t = 0, n = 0; const metas = {}; const lim = today0(), ini = S.config.inicio || "2000-01-01";
  const alvo = {};
  for (const g of S.config.metas) { metas[g.nome] = 0; alvo[g.nome] = 0; }
  for (let i = 0; i < days; i++) {
    const d = addDays(start, i), s = dayStats(d);
    if (d <= lim && key(d) >= ini) { t += s.total; n += s.done; }
    for (const b of s.items) if (b.meta && b.meta in metas) { alvo[b.meta]++; if (s.set.has(b.id)) metas[b.meta]++; }
  }
  return { total: t, done: n, pct: t ? n / t : 0, metas, alvo };
}
// sequência: até 2 dias seguidos abaixo da meta são tolerados; o 3º seguido quebra. Dias sem atividades não contam.
function streakInfo(){
  const ini = S.config.inicio || ""; let n = 0, misses = 0, recentMisses = 0, counting = true;
  const t0 = today0(), td = dayOnTime(t0), todayOk = !td.neutral && td.ok;
  if (todayOk) n++;
  for (let i = 1; i < 1500; i++) {
    const d = addDays(t0, -i); if (key(d) < ini) break;
    const s = dayOnTime(d); if (s.neutral) continue;
    if (s.ok) { n++; misses = 0; counting = false; }
    else { misses++; if (counting) recentMisses = misses; if (misses >= 3) break; }
  }
  if (recentMisses >= 3) { n = todayOk ? 1 : 0; recentMisses = 0; }
  return { n, folgaUsada: todayOk ? 0 : recentMisses, todayOk };
}
function streak(){ return streakInfo().n; }
function setMark(d, id, on, at){
  const k = key(d), mk = k.slice(0,7);
  S.months[mk] = S.months[mk] || { c: {} };
  S.months[mk].t = S.months[mk].t || {};
  const arr = new Set(S.months[mk].c[k] || []);
  if (on) { arr.add(id); (S.months[mk].t[k] = S.months[mk].t[k] || {})[id] = at || new Date().toISOString(); }
  else { arr.delete(id); if (S.months[mk].t[k]) delete S.months[mk].t[k][id]; }
  S.months[mk].c[k] = [...arr];
}
function toggle(d, id){
  const on = !doneSet(d).has(id);
  if (!on) { withUndo("Atividade desmarcada", () => setMark(d, id, false)); }
  else setMark(d, id, true);
  persist(); reschedule(); render();
}

/* ---------- notificações ---------- */
let schedT = null, lastSched = 0;
function reschedule(){ clearTimeout(schedT); schedT = setTimeout(doSchedule, 800); }
function nid(s){ let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 1) % 2000000000 + 1000; }
async function doSchedule(){
  if (!LN || !S || !S.config) return;
  try {
    const pend = await LN.getPending();
    const old = (pend.notifications || []).filter(n => !(n.extra && n.extra.tipo === "adiar"));
    if (old.length) await LN.cancel({ notifications: old.map(n => ({ id: n.id })) });
    const N = S.config.notif || { on: true, min: 10 };
    if (!N.on) { setNStatus(); return; }
    if (!(N.min > 0) && !N.hora && !S.config.semana.some(d => d.some(b => b.notif && (b.avMin > 0 || b.avHora)))) { setNStatus("Nenhum aviso: escolha avisar antes ou na hora."); return; }
    const perm = await LN.checkPermissions();
    if (perm.display !== "granted") { const r = await LN.requestPermissions(); if (r.display !== "granted") { setNStatus("Permissão de notificação negada. Libere nas configurações do Android."); return; } }
    const list = []; const agora = new Date(), t0 = today0();
    const hora = b => b.ini === b.fim ? `Às ${b.ini}` : `${b.ini} às ${b.fim}`;
    const antes = N.min > 0, naHora = !!N.hora;
    const mtxt = N.min >= 60 ? "1 hora" : N.min + " min";
    let ultimo = null;
    for (let i = 0; i < 45 && list.length < 450; i++) {
      const d = addDays(t0, i), k = key(d), feitos = doneSet(d);
      for (const b of itemsFor(d)) {
        if (!b.notif || feitos.has(b.id)) continue;
        const bMin = b.avMin !== undefined ? b.avMin : (N.min || 0), bHora = b.avHora !== undefined ? b.avHora : !!N.hora;
        const tid = nid("t|" + k + "|" + b.id), hid = nid("h|" + k + "|" + b.id);
        const extra = { k, id: b.id, tipo: "tarefa", c: counts(b) ? 1 : 0, pq: nid("p|" + k + "|" + b.id), tq: tid, hq: hid };
        const body = (b.plano ? "Plano: " + b.plano + " · " : "") + hora(b);
        const at = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, toMin(b.ini) - bMin);
        if (bMin > 0 && at > agora) { list.push({ id: tid, title: `Em ${bMin >= 60 ? "1 hora" : bMin + " min"}: ${b.titulo}`, body, channelId: "rotina", actionTypeId: "TAREFA", extra, schedule: { at, allowWhileIdle: true } }); ultimo = d; }
        const ah = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, toMin(b.ini));
        if (bHora && ah > agora) { list.push({ id: hid, title: `Agora: ${b.titulo}`, body, channelId: "rotina", actionTypeId: "TAREFA", extra, schedule: { at: ah, allowWhileIdle: true } }); ultimo = d; }
        if (b.meta && b.ini !== b.fim) {
          const q = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, toMin(b.fim) + 30);
          if (q > agora) list.push({ id: nid("p|" + k + "|" + b.id), title: `Conseguiu fazer ${b.titulo}?`, body: "Marque aqui para manter suas metas em dia.", channelId: "rotina", actionTypeId: "PERGUNTA", extra: { ...extra, tipo: "pergunta" }, schedule: { at: q, allowWhileIdle: true } });
        }
      }
    }
    if (ultimo) list.push({ id: 999001, title: "Kairoz", body: "Abra o Kairoz para renovar seus avisos dos próximos dias.", channelId: "rotina", extra: { tipo: "renovar" }, schedule: { at: new Date(ultimo.getFullYear(), ultimo.getMonth(), ultimo.getDate(), 20, 0), allowWhileIdle: true } });
    if (list.length) await LN.schedule({ notifications: list });
    lastSched = Date.now();
    setNStatus(`${list.length} avisos programados.`);
  } catch (e) { setNStatus("Não foi possível programar os avisos: " + (e && e.message || e)); }
}
function migExtras(){
  const c = S.config; if (!c || !(c.extras || []).length) return;
  for (const x of c.extras) {
    const dia = c.semana[x.dia] || (c.semana[x.dia] = []);
    if (dia.some(b => (b.titulo || "").trim().toLowerCase() === (x.titulo || "").trim().toLowerCase())) continue; // já existe na rotina: vale a de agora
    const b = clone(x); delete b.dia; delete b.quinzenal;
    if (x.quinzenal) { b.rep = "quinzenal"; b.ref = x.quinzenal; }
    b.id = b.id || uid(); dia.push(b); dia.sort((p,q) => p.ini.localeCompare(q.ini));
  }
  c.extras = [];
}
function migNotif(){ const N = S.config.notif = S.config.notif || { on: true, min: 10 }; if (N.hora === undefined) N.hora = N.min === 0; }
function setNStatus(t){ const el = $("#n-status"); if (el) el.textContent = t || (S.config.notif.on ? "" : "Notificações desligadas."); }
async function initNotif(){
  if (!LN) return;
  try { await LN.createChannel({ id: "rotina", name: "Rotina", description: "Avisos das atividades", importance: 5, visibility: 1, vibration: true }); } catch(e) {}
  try {
    await LN.registerActionTypes({ types: [
      { id: "TAREFA", actions: [{ id: "feito", title: "Feito" }, { id: "adiar", title: "Adiar 10 min" }] },
      { id: "PERGUNTA", actions: [{ id: "feito", title: "Sim, fiz" }, { id: "nao", title: "Não" }] } ] });
  } catch(e) {}
  if (!initNotif._l) {
    initNotif._l = true;
    LN.addListener("localNotificationActionPerformed", async ev => {
      const n = ev.notification || {}, x = n.extra || {};
      if (!x.k || !x.id) return;
      const d = parse(x.k);
      if (ev.actionId === "feito") { setMark(d, x.id, true); persist(true); reschedule(); render(); toast("Marcado como feito"); }
      else if (ev.actionId === "adiar") {
        try { await LN.schedule({ notifications: [{ id: nid("a|" + x.k + "|" + x.id + "|" + Date.now()), title: n.title, body: n.body, channelId: "rotina", actionTypeId: "TAREFA", extra: { ...x, tipo: "adiar" }, schedule: { at: new Date(Date.now() + 600000), allowWhileIdle: true } }] }); toast("Aviso adiado por 10 minutos"); } catch(e) {}
      }
      else if (ev.actionId === "tap") { dDay = d; setView("hoje"); }
    });
  }
  doSchedule();
}

/* ---------- widget da tela inicial ---------- */
const KW = isNative && CX && CX.registerPlugin ? CX.registerPlugin("KairozWidget") : null;
/* marcações feitas pelo botão "Feito" da notificação, sem abrir o app */
async function aplicarPendentes(){
  if (!KW || !S || !S.config) return;
  try {
    const r = await KW.pendentes(), fila = JSON.parse((r && r.fila) || "[]");
    let n = 0;
    for (const x of fila) { if (!x.k || !x.id) continue; const d = parse(x.k); if (!doneSet(d).has(x.id)) { setMark(d, x.id, true, x.at); n++; } }
    if (n) { persist(true); reschedule(); render(); }
  } catch(e) {}
}
if (KW) { try { Promise.resolve(KW.addListener("acao", () => aplicarPendentes())).catch(() => {}); } catch(e) {} }
let widT = null;
function syncWidget(){
  if (!KW || !S || !S.config) return;
  clearTimeout(widT);
  widT = setTimeout(() => {
    try {
      const t = today0(), st = dayStats(t), si = streakInfo(), mon = monday(t), tm = dayStats(addDays(t, 1));
      const sem = [];
      for (let i = 0; i < 7; i++) { const d = addDays(mon, i); if (d > t) { sem.push(-1); continue; } const x = dayStats(d); sem.push(x.total ? Math.round(x.pct * 100) : -1); }
      const data = { k: key(t), pct: st.total ? Math.round(st.pct * 100) : -1, feitas: st.done, tot: st.total, seq: si.n, ok: !!si.todayOk, folga: si.folgaUsada || 0, sem, wi: (t.getDay() + 6) % 7, lim: S.config.limiar || 80, k2: key(addDays(t, 1)), tot2: tm.total, prox: Object.fromEntries([2,3,4,5,6,7].map(i => { const d = addDays(t, i); return [key(d), dayStats(d).total]; })) };
      KW.refresh({ data: JSON.stringify(data) }).catch(() => {});
    } catch(e) {}
  }, 700);
}

/* ---------- backup ---------- */
function backupData(){ return { app: "kairoz", versao: 1, criado: new Date().toISOString(), dados: S }; }
/* ---------- entregar arquivos (compartilhar ou salvar em Documentos) ---------- */
function fstatus(el, t, err){ const s = $(el); if (s) { s.textContent = t; s.style.color = err ? "#e5484d" : ""; } }
async function deliver(nome, data, encoding, mode, el, mime){
  // data: texto (utf8) ou base64 (encoding null)
  if (!isNative) {
    const blob = encoding ? new Blob([data], { type: mime }) : new Blob([Uint8Array.from(atob(data), c => c.charCodeAt(0))], { type: mime });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nome;
    document.body.appendChild(a); a.click(); a.remove(); fstatus(el, "Arquivo baixado: " + nome); return true;
  }
  if (!FS) { fstatus(el, "Recurso de arquivos não encontrado no app.", true); return false; }
  try {
    if (mode === "save") {
      const r = await FS.writeFile({ path: "Kairoz/" + nome, data, directory: "DOCUMENTS", recursive: true, ...(encoding ? { encoding } : {}) });
      fstatus(el, "Salvo em Documentos/Kairoz/" + nome + ". Abra pelo app Arquivos do celular.");
      return true;
    }
    if (!SH) { fstatus(el, "Compartilhamento não encontrado no app.", true); return false; }
    const can = SH.canShare ? await SH.canShare().catch(() => ({ value: true })) : { value: true };
    if (!can.value) { fstatus(el, "Este aparelho não permite compartilhar.", true); return false; }
    const r = await FS.writeFile({ path: nome, data, directory: "CACHE", ...(encoding ? { encoding } : {}) });
    fstatus(el, "Abrindo opções de compartilhamento…");
    await SH.share({ title: nome, files: [r.uri], dialogTitle: "Salvar ou compartilhar" });
    fstatus(el, "Pronto: " + nome);
    return true;
  } catch (e) {
    const msg = String(e && e.message || e);
    if (msg.toLowerCase().includes("cancel")) { fstatus(el, "Compartilhamento cancelado."); return false; }
    fstatus(el, "Erro: " + msg + ".", true); return false;
  }
}
async function exportBackup(mode){
  const txt = JSON.stringify(backupData(), null, 1);
  const ok = await deliver(`kairoz-backup-${key(today0())}.json`, txt, "utf8", mode || "share", "#bk-status", "application/json");
  if (ok) { S.meta.lastBackup = new Date().toISOString(); persist(true); render(); }
}
function readBackupFile(file){
  return new Promise((ok, fail) => {
    const r = new FileReader();
    r.onload = () => {
      try {
        const o = JSON.parse(r.result);
        const d = o && o.app === "kairoz" ? o.dados : null;
        if (!d || !d.config || !Array.isArray(d.config.semana) || d.config.semana.length !== 7) throw new Error("arquivo inválido");
        d.months = d.months || {}; d.dias = d.dias || {}; d.logs = d.logs || {}; d.meta = d.meta || {};
        d.config.notif = d.config.notif || { on: true, min: 10 };
        ok(d);
      } catch (e) { fail(e); }
    };
    r.onerror = () => fail(r.error);
    r.readAsText(file);
  });
}


/* ---------- PDF da rotina (A4 paisagem) ---------- */
async function exportPDF(mode){
  if (!window.jspdf) { toast("Gerador de PDF indisponível"); return; }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const cor = $("#pdf-cor").checked, livre = $("#pdf-livre").checked;
  const W = 297, H = 210, M = 10, order = [1,2,3,4,5,6,0];
  const nome = S.config.usuario ? " - " + S.config.usuario : "";
  doc.setFont("helvetica", "bold"); doc.setFontSize(15); doc.setTextColor(26,26,26);
  doc.text("Rotina semanal" + nome, M, M + 5);
  doc.setFont("helvetica", "normal"); doc.setFontSize(8); doc.setTextColor(110,110,115);
  doc.text("Kairoz  |  gerado em " + new Date().toLocaleDateString("pt-BR"), W - M, M + 5, { align: "right" });
  const top = M + 11, colW = (W - 2*M) / 7, gap = 1.2;
  const lists = order.map(d => S.config.semana[d].filter(b => livre || !b.livre));
  const extras = (S.config.extras || []);
  const notes = extras.map(x => `${x.titulo}: ${DN[x.dia]} ${x.ini}${x.fim !== x.ini ? "-" + x.fim : ""}${x.quinzenal ? " (quinzenal)" : ""}`);
  const bottom = H - M - (notes.length ? 7 : 3);
  const rows = Math.max(1, ...lists.map(l => l.length));
  const headH = 7, rowH = Math.min(11, (bottom - top - headH) / rows);
  const fs = Math.max(5.6, Math.min(8, rowH * 0.95));
  order.forEach((d, i) => {
    const x = M + i * colW;
    doc.setFillColor(58,58,58); doc.roundedRect(x + gap/2, top, colW - gap, headH - 1, 1.2, 1.2, "F");
    doc.setFont("helvetica", "bold"); doc.setFontSize(9); doc.setTextColor(255,255,255);
    doc.text(DN[d].toUpperCase(), x + colW/2, top + 4.3, { align: "center" });
    lists[i].forEach((b, j) => {
      const y = top + headH + j * rowH;
      if (cor) { if (j % 2) doc.setFillColor(236,236,238); else doc.setFillColor(227,212,255); }
      else { if (j % 2) doc.setFillColor(242,242,242); else doc.setFillColor(255,255,255); }
      doc.setDrawColor(cor ? 255 : 200);
      doc.roundedRect(x + gap/2, y + 0.3, colW - gap, rowH - 0.6, 1, 1, cor ? "F" : "FD");
      const hora = b.ini === b.fim ? b.ini : b.ini + "-" + b.fim;
      doc.setFont("helvetica", "normal"); doc.setFontSize(fs - 1.4); doc.setTextColor(90,90,95);
      doc.text(hora, x + gap/2 + 1.3, y + fs * 0.42 + 0.6);
      doc.setFont("helvetica", b.meta ? "bold" : "normal"); doc.setFontSize(fs); doc.setTextColor(26,26,26);
      const tw = colW - gap - 2.6;
      let lines = doc.splitTextToSize(b.titulo, tw);
      const maxL = Math.max(1, Math.floor((rowH - fs * 0.42 - 1) / (fs * 0.4)));
      if (lines.length > maxL) { lines = lines.slice(0, maxL); lines[maxL-1] = lines[maxL-1].replace(/.{0,2}$/, "") + "…"; }
      doc.text(lines, x + gap/2 + 1.3, y + fs * 0.42 + 0.6 + fs * 0.4);
    });
  });
  doc.setFont("helvetica", "italic"); doc.setFontSize(7.5); doc.setTextColor(110,110,115);
  if (notes.length) doc.text("Além da rotina: " + notes.join("  |  "), M, H - M - 1);
  const b64 = doc.output("datauristring").split(",")[1];
  await deliver(`kairoz-rotina-semanal-${key(today0())}.pdf`, b64, null, mode || "share", "#pdf-status", "application/pdf");
}
$("#pdf-go").onclick = () => exportPDF("share");


/* ---------- frase do dia ---------- */
function showQuote(){
  const t = today0(), y = t.getFullYear(), doy = Math.round((t - new Date(y,0,1)) / 86400000);
  const idx = QUOTES.map((_, i) => i); let s = y * 9301 + 49297;
  for (let i = idx.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor(s / 233280 * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  return QUOTES[idx[doy % idx.length]];
}
function fraseHoje(force){
  if (!S || !S.config) return false;
  if (!force && (S.config.frases === false || S.meta.fraseDia === key(today0()))) return false;
  const q = showQuote();
  S.meta.fraseDia = key(today0()); persist();
  modal({ title: "", html: `<div class="qic" aria-hidden="true">✦</div><p class="mut" style="margin:0;font-size:13px">Frase do dia</p><p class="qt">“${esc(q.t)}”</p><div class="qa">— ${esc(q.a)}${q.c ? " · " + esc(q.c) : ""}</div>`,
    buttons: [{ t: "Não mostrar mais", cls: "ghost", fn: () => { S.config.frases = false; persist(); toast("Frases desligadas. Dá para religar em Configurações → Aparência"); } }, { t: "Bora!", fn: () => {} }] });
  return true;
}
/* ---------- janela ---------- */
let mClose = null;
function modal(o){
  const m = $("#modal");
  $("#m-t").textContent = o.title || ""; $("#m-t").hidden = !o.title;
  $("#m-b").innerHTML = o.html || "";
  const a = $("#m-a"); a.innerHTML = "";
  const close = () => { m.hidden = true; mClose = null; if (o.onclose) o.onclose(); };
  (o.buttons || [{ t: "OK" }]).forEach(bt => {
    const el = document.createElement("button"); el.className = "btn" + (bt.cls ? " " + bt.cls : ""); el.textContent = bt.t;
    el.onclick = () => { if (bt.fn && bt.fn() === false) return; close(); };
    a.append(el);
  });
  m.hidden = false; mClose = close;
  m.onclick = e => { if (e.target === m && o.dismiss !== false) close(); };
  if (o.onopen) o.onopen();
  return close;
}
function confirmar(title, text, okT, fn, perigo){ modal({ title, html: `<p class="mut" style="margin:0">${esc(text)}</p>`, buttons: [{ t: "Cancelar", cls: "ghost" }, { t: okT, cls: perigo ? "danger" : "", fn }] }); }
/* primeiro contato: avisos; depois, frase do dia */
const APK_URL = "https://github.com/iago197/kairoz/releases/latest/download/Kairoz.apk";
let updAvisado = false, saiuEm = 0;
function abrirLink(u){ const a = document.createElement("a"); a.href = u; a.target = "_blank"; a.rel = "noopener"; document.body.append(a); a.click(); a.remove(); }
async function abertura(){
  if (!S || !S.config || !$("#modal").hidden || (typeof TR !== "undefined" && TR)) return;
  await checkUpdate();
  if (!$("#modal").hidden) return;
  if (novaVersao && !updAvisado) {
    updAvisado = true;
    modal({ title: "Nova versão do Kairoz", html: `<div class="qic" aria-hidden="true">⬆️</div><p class="mut" style="margin:0">A versão 1.${novaVersao} já está disponível, com melhorias e correções. Seus dados continuam no celular ao atualizar.</p>`,
      dismiss: false,
      buttons: [{ t: "Atualizar mais tarde", cls: "ghost", fn: () => { setTimeout(abertura, 300); } }, { t: "Atualizar agora", fn: () => { abrirLink(APK_URL); toast("Baixando a nova versão. Abra o arquivo para instalar."); } }] });
    return;
  }
  if (!S.meta.tour && typeof ofertaTour === "function") { ofertaTour(() => abertura()); return; }
  if (isNative && !S.meta.guiaOk && Date.now() >= (S.meta.guiaAte || 0)) {
    modal({ title: "Habilite as notificações", html: `<div class="qic" aria-hidden="true">🔔</div><p class="mut" style="margin:0">Para o Kairoz avisar na hora de cada atividade, faça uma configuração rápida no seu celular. Leva 1 minuto.</p>`,
      dismiss: false,
      buttons: [{ t: "Ignorar", cls: "ghost", fn: () => { S.meta.guiaAte = Date.now() + 7 * 86400000; persist(); setTimeout(() => fraseHoje(), 300); } }, { t: "Configurar", fn: () => { setView("guia"); } }] });
    return;
  }
  fraseHoje();
}

/* ---------- componentes ---------- */
const pc = x => Math.round(x * 100) + "%";
function bar(label, n, alvo){
  const p = Math.min(1, alvo ? n / alvo : 0);
  return `<div class="goal"><div class="row"><span>${esc(label)}</span><span>${n}/${alvo} · ${pc(alvo ? n/alvo : 0)}</span></div><div class="bar"><i style="width:${p*100}%"></i></div></div>`;
}
// alvo da meta: automático (quantas vezes as atividades dela aparecem no período) ou um número fixo por semana
const metaAlvo = (g, st, mult) => g.fixo ? Math.round(g.alvo * (mult || 1)) : (st.alvo && st.alvo[g.nome]) || 0;
function goalsHTML(st, mult){ return S.config.metas.map(g => { const a = metaAlvo(g, st, mult); return !g.fixo && !a ? `<div class="goal"><div class="row"><span>${esc(g.nome)}</span><span class="mut">nenhuma atividade no período</span></div><div class="bar"><i style="width:0"></i></div></div>` : bar(g.nome, st.metas[g.nome] || 0, a); }).join("") || '<p class="mut">Nenhuma meta definida.</p>'; }
function ring(p, big, small){
  const r = 46, C = 2 * Math.PI * r;
  return `<svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--line)" stroke-width="12"/>
  <circle cx="55" cy="55" r="${r}" fill="none" style="stroke:var(--ring);filter:var(--rf)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 55 55)"/></svg>
  <div><div class="big">${big}</div><div class="mut">${small}</div></div>`;
}
const heat = (p, any) => !any && p === 0 ? "var(--card)" : p >= .8 ? "var(--h3)" : p >= .5 ? "var(--h2)" : "var(--h1)";
const monthDays = ref => new Date(ref.getFullYear(), ref.getMonth()+1, 0).getDate();

/* ---------- telas ---------- */
function renderInicio(){
  const now = new Date(), h = now.getHours(), nome = S.config.usuario, t = today0();
  $("#i-hello").textContent = (h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite") + (nome ? ", " + nome : "") ;
  $("#i-date").textContent = DN[t.getDay()][0].toUpperCase() + DN[t.getDay()].slice(1) + "-feira".repeat(t.getDay() > 0 && t.getDay() < 6 ? 1 : 0) + ", " + t.getDate() + " de " + MN[t.getMonth()];
  const s = dayStats(t), st = streak(), si = streakInfo(), hojeConta = si.todayOk;
  const limN = S.config.limiar || 80, lim = limN / 100, falta = Math.max(0, Math.ceil(lim * s.total - 1e-9) - s.done);
  const fol = si.folgaUsada === 2 ? " Hoje é o último dia antes de perder a sequência." : si.folgaUsada === 1 ? " Você já usou 1 dos 2 dias de folga." : "";
  const msg = s.total === 0 ? "Dia sem atividades: não conta nem quebra a sequência." : hojeConta ? (s.pct >= 1 ? "Dia completo! ✨" : "Hoje já conta para a sequência ✓") : (st > 0 ? `Faltam ${falta} ${falta===1?"atividade":"atividades"} para manter a sequência.` : `Cumpra ${falta} ${falta===1?"atividade":"atividades"} para começar sua sequência.`) + fol;
  const p = s.total ? s.pct : 0, P = Math.round(p * 100), lv = !s.total ? "var(--line)" : P >= limN ? "var(--lv3)" : P >= 50 ? "var(--lv2)" : "var(--lv1)";
  const r = 46, C = 2 * Math.PI * r;
  $("#i-dia").innerHTML = `<div class="rg"><svg viewBox="0 0 110 110" aria-hidden="true"><circle cx="55" cy="55" r="${r}" fill="none" stroke="var(--line)" stroke-width="11"/>
    <circle cx="55" cy="55" r="${r}" fill="none" stroke="${lv}" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C*p} ${C}" transform="rotate(-90 55 55)" style="filter:drop-shadow(0 0 5px ${lv})${p > 0 ? "" : ";opacity:0"}"/></svg>
    <div><b>${s.total ? P + "%" : "–"}</b><small>${s.done}/${s.total} hoje</small></div></div>
    <div><div class="sq"><span class="fl" aria-hidden="true">${hojeConta || si.folgaUsada === 0 ? "🔥" : "⏳"}</span><b>${st}</b><span>${st===1?"dia<br>seguido":"dias<br>seguidos"}</span></div><span class="msg">${esc(msg)}</span></div>`;
  $("#i-dia").classList.toggle("on", hojeConta);
  $("#i-dia").setAttribute("aria-label", `Hoje ${s.total ? P + "%" : "sem atividades"}, ${st} dias seguidos. ${msg}`);
  const bas = S.meta.limpeza ? [] : blocosBasicos();
  $("#i-clean").hidden = !bas.length;
  if (bas.length) $("#i-clean-txt").textContent = `Sua rotina tem ${bas.length} blocos de rotina básica (café, banho, refeições, dormir, tempo livre). Para focar no essencial, eles podem sair da rotina e da porcentagem.`;
  const wd = t.getDay(), rk = key(revWeek());
  $("#i-rev").hidden = !([6,0,1].includes(wd) && !(S.revisoes && S.revisoes[rk]));
  $("#i-upd").hidden = !novaVersao;
  if (novaVersao) $("#i-upd-txt").textContent = `Nova versão do Kairoz disponível (1.${novaVersao}).`;
}
function renderGuia(){ renderGuide(); }
let dEdit = false, dPastOpen = false;
function dayList(d){ // garante a lista personalizada do dia
  const k = key(d); S.dias = S.dias || {};
  if (!S.dias[k]) S.dias[k] = { lista: baseItems(d) };
  return S.dias[k].lista;
}
function renderDayEditor(){
  const lst = (S.dias && S.dias[key(dDay)]) ? S.dias[key(dDay)].lista.slice().sort((a,b)=>a.ini.localeCompare(b.ini)) : baseItems(dDay);
  $("#dlist").innerHTML = `<p class="note" style="margin-top:0">As mudanças valem só para este dia. A rotina das outras semanas continua igual.</p><div class="elist">` +
    (lst.map(b => `<div class="erow2">
      <div class="et"><b>${esc(b.titulo)}</b><span>${esc(b.ini)}${b.fim && b.fim !== b.ini ? " – " + esc(b.fim) : ""}${b.pontual ? " · só neste dia" : ""}${b.autor ? " · por " + esc(b.autor) : ""}</span></div>
      <button class="ib${b.notif ? " on" : ""}" data-dbell="${esc(b.id)}" aria-label="${b.notif ? "Aviso ligado" : "Aviso desligado"}: ${esc(b.titulo)}">${b.notif ? SVGI.bell : SVGI.bellOff}</button>
      <button class="ib" data-dedit="${esc(b.id)}" aria-label="Editar ${esc(b.titulo)}">${SVGI.edit}</button>
      <button class="ib del" data-ddel="${esc(b.id)}" aria-label="Remover ${esc(b.titulo)} deste dia">${SVGI.trash}</button></div>`).join("") || '<p class="mut" style="padding:12px 14px;margin:0">Nenhuma atividade neste dia.</p>') +
    `</div><div class="flex" style="margin-top:12px"><button class="btn" id="d-add">+ Atividade</button><button class="btn ghost" id="d-clear">Esvaziar o dia</button>${S.dias && S.dias[key(dDay)] ? '<button class="btn ghost" id="d-reset">Voltar à rotina padrão</button>' : ""}</div>
     <div class="flex" style="margin-top:10px"><button class="btn ghost" id="d-done">Concluir edição</button></div>`;
}
function renderHoje(){
  const t = today0(), isToday = key(dDay) === key(t);
  const custom = !!(S.dias && S.dias[key(dDay)]);
  $("#dcustom").hidden = !custom || dEdit;
  $("#dedit").hidden = dEdit;
  $("#dtitle").textContent = isToday ? "Hoje" : DN[dDay.getDay()];
  $("#dsub").textContent = DN[dDay.getDay()] + ", " + dDay.getDate() + " de " + MN[dDay.getMonth()];
  $("#dtoday").hidden = isToday;
  const s = dayStats(dDay), now = new Date(), hm = pad(now.getHours()) + ":" + pad(now.getMinutes());
  const itemHTML = (b, idx) => {
    const done = s.set.has(b.id);
    const isNow = isToday && b.ini <= hm && hm < (b.fim > b.ini ? b.fim : b.ini);
    const hora = b.ini === b.fim ? esc(b.ini) : esc(b.ini) + `<small>até ${esc(b.fim)}</small>`;
    const subt = [b.pontual ? "só neste dia" : "", b.autor ? "por " + b.autor : "", b.plano ? "plano: " + b.plano : "", b.meta ? "meta: " + b.meta : "", b.livre ? "tempo livre" : "", b.opcional ? "opcional" : "", b.notif && S.config.notif.on ? "🔔" : ""].filter(Boolean).join(" · ");
    return `<div class="item${idx%2?" b":""}${done?" done":""}${isNow?" now":""}${b.livre?" free":""}" data-id="${esc(b.id)}">
      <button class="ia" data-info="${esc(b.id)}" aria-label="Detalhes de ${esc(b.titulo)}"><span class="t">${hora}</span><span class="n">${esc(b.titulo)}${subt?`<em>${esc(subt)}</em>`:""}</span></button>
      <button class="chkb" data-chk="${esc(b.id)}" aria-pressed="${done}" aria-label="${done ? "Desmarcar" : "Marcar como feita"}: ${esc(b.titulo)}"><span class="chk"></span></button></div>`;
  };
  if (dEdit) renderDayEditor();
  else if (!s.items.length) $("#dlist").innerHTML = '<p class="mut">Nada programado.</p>';
  else if (isToday) {
    const passou = b => s.set.has(b.id) || (b.ini !== b.fim ? b.fim <= hm : b.ini < hm);
    const ab = s.items.filter(b => !passou(b)), fe = s.items.filter(passou);
    $("#dlist").innerHTML = (fe.length ? `<details class="past"${dPastOpen ? " open" : ""}><summary>Concluídas e passadas (${fe.length})</summary><div class="list">${fe.map(itemHTML).join("")}</div></details>` : "") + (ab.map(itemHTML).join("") || '<p class="mut" style="text-align:center">Tudo do dia já passou. Bom descanso!</p>');
  } else $("#dlist").innerHTML = s.items.map(itemHTML).join("");
  $("#dring").innerHTML = ring(s.pct, pc(s.pct), `${s.done}/${s.total} atividades`);
  $("#dgoals").innerHTML = goalsHTML(rangeStats(monday(dDay), 7), 1);
  const st = streak();
  $("#streak").textContent = st + (st === 1 ? " dia" : " dias");
  $("#streaktxt").textContent = `dias seguidos com ${S.config.limiar || 80}% ou mais da rotina cumprida`;
}
function renderSemana(){
  const end = addDays(wMon, 6), t = key(today0());
  $("#wsub").textContent = `${wMon.getDate()}/${pad(wMon.getMonth()+1)} a ${end.getDate()}/${pad(end.getMonth()+1)}`;
  const w = rangeStats(wMon, 7);
  const metaN = S.config.metas.reduce((a,g)=>a+Math.min(w.metas[g.nome]||0,metaAlvo(g,w,1)),0), metaT = S.config.metas.reduce((a,g)=>a+metaAlvo(g,w,1),0);
  $("#wkpis").innerHTML = `<div class="kpi"><b>${pc(w.pct)}</b><span>da rotina cumprida (até hoje)</span></div>
    <div class="kpi"><b>${w.done}/${w.total}</b><span>atividades feitas</span></div>
    <div class="kpi"><b>${metaN}/${metaT}</b><span>metas semanais</span></div>`;
  let html = "";
  for (let i = 0; i < 7; i++) {
    const d = addDays(wMon, i), s = dayStats(d);
    html += `<button class="wd${key(d)===t?" today":""}" data-day="${key(d)}"><div><h3>${DN[d.getDay()]} ${d.getDate()}</h3><div class="pc">${key(d)<(S.config.inicio||"")?"—":pc(s.pct)}</div><div class="mut">${s.done}/${s.total}</div></div>
      <ul>${s.items.filter(b=>!b.livre).map((b,j)=>`<li class="${j%2?"b ":""}${s.set.has(b.id)?"d":""}">${esc(b.ini)} ${esc(b.titulo)}</li>`).join("")}</ul></button>`;
  }
  $("#wgrid").innerHTML = html;
}
function renderMes(){
  const y = mRef.getFullYear(), m = mRef.getMonth(), nd = monthDays(mRef), t = key(today0());
  $("#mtitle").textContent = MN[m] + " " + y; $("#mtitle").style.textTransform = "capitalize";
  const st = rangeStats(mRef, nd); let best = 0, elig = 0;
  for (let i = 0; i < nd; i++) { const d = addDays(mRef,i); if (d <= today0() && key(d) >= (S.config.inicio||"")) { elig++; if (dayStats(d).pct >= (S.config.limiar||80)/100) best++; } }
  $("#mkpis").innerHTML = `<div class="kpi"><b>${pc(st.pct)}</b><span>da rotina no mês (até hoje)</span></div>
    <div class="kpi"><b>${st.done}/${st.total}</b><span>atividades feitas</span></div>
    <div class="kpi"><b>${best}/${elig}</b><span>dias acima de ${S.config.limiar||80}%</span></div>`;
  let html = ["seg","ter","qua","qui","sex","sáb","dom"].map(x=>`<div class="h">${x}</div>`).join("");
  for (let i = 0; i < (mRef.getDay() + 6) % 7; i++) html += `<div class="cell empty"></div>`;
  for (let i = 0; i < nd; i++) {
    const d = addDays(mRef, i), s = dayStats(d);
    html += `<button class="cell${key(d)===t?" today":""}" data-day="${key(d)}" style="background:${heat(s.pct,s.any)};color:${s.any?"var(--htx)":"inherit"}"><b>${d.getDate()}</b><span>${s.any?pc(s.pct)+"<br>"+s.done+"/"+s.total:""}</span></button>`;
  }
  $("#mcal").innerHTML = html;
  $("#mgoals").innerHTML = goalsHTML(st, nd / 7);
}
function renderMetas(){
  $("#ggoalsW").innerHTML = goalsHTML(rangeStats(monday(today0()), 7), 1);
  const nd = monthDays(today0()), m1 = new Date(today0().getFullYear(), today0().getMonth(), 1);
  $("#ggoalsM").innerHTML = goalsHTML(rangeStats(m1, nd), nd / 7);
  const ligadas = nome => [...new Set(S.config.semana.flat().filter(b => b.meta === nome).map(b => b.titulo))];
  $("#gedit").innerHTML = S.config.metas.map((g,i)=>{ const L = ligadas(g.nome); return `<div class="gmeta"><div class="flex" style="margin:0"><input value="${esc(g.nome)}" data-gn="${i}" aria-label="Nome da meta" style="flex:1;min-width:150px"><select data-gm="${i}" aria-label="Alvo da meta" style="width:auto"><option value="auto"${g.fixo ? "" : " selected"}>Alvo automático</option><option value="fixo"${g.fixo ? " selected" : ""}>Número fixo</option></select>${g.fixo ? `<input type="number" min="1" value="${g.alvo || 1}" data-ga="${i}" aria-label="Vezes por semana" style="width:80px"><span class="mut">vezes por semana</span>` : ""}<button class="iconbtn" data-gd="${i}" aria-label="Remover meta">✕</button></div>
    <div class="flex" style="margin:6px 0 0;align-items:center"><span class="note" style="margin:0;flex:1;${L.length ? "" : "color:#e5484d"}">${L.length ? "Contam: " + L.map(esc).join(", ") : "Nenhuma atividade ligada: esta meta ainda não soma nada."}</span><button class="btn ghost" data-gativ="${i}" style="min-height:36px;padding:6px 12px">Escolher atividades</button></div></div>`; }).join("");
  $("#limiar").value = S.config.limiar || 80;
}
const fmtR = v => (v<0?"-":"") + "R$ " + Math.abs(v).toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2});
function lineChart(svg, pts, fmt){
  const W = svg.clientWidth || 300, H = svg.clientHeight || 200, pL = 54, pR = 12, pT = 12, pB = 26;
  if (!pts.length) { svg.innerHTML = `<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="currentColor" opacity=".55" font-size="14">Sem registros ainda</text>`; return; }
  const ys = pts.map(p=>p.y); let mn = Math.min(...ys), mx = Math.max(...ys); if (mn === mx) { mn -= 1; mx += 1; }
  const X = i => pL + (pts.length===1 ? (W-pL-pR)/2 : i*(W-pL-pR)/(pts.length-1)), Y = v => pT + (mx-v)*(H-pT-pB)/(mx-mn);
  const step = Math.max(1, Math.ceil(pts.length / (W < 520 ? 3 : 6)));
  svg.innerHTML = `<g fill="currentColor" font-size="11" opacity=".6"><text x="4" y="${Y(mx)+4}">${esc(fmt(mx))}</text><text x="4" y="${Y(mn)+4}">${esc(fmt(mn))}</text></g>
   <line x1="${pL}" x2="${W-pR}" y1="${Y(mn)}" y2="${Y(mn)}" stroke="var(--line)"/>
   <path d="${pts.map((p,i)=>(i?"L":"M")+X(i).toFixed(1)+","+Y(p.y).toFixed(1)).join("")}" fill="none" style="stroke:var(--ring)" stroke-width="2.5"/>
   ${pts.map((p,i)=>`<circle cx="${X(i)}" cy="${Y(p.y)}" r="3.5" style="fill:var(--ring)"/>`).join("")}
   <g fill="currentColor" font-size="11" opacity=".6">${pts.map((p,i)=>i%step===0||i===pts.length-1?`<text x="${X(i)}" y="${H-6}" text-anchor="middle">${esc(p.l)}</text>`:"").join("")}</g>`;
}
/* ---------- registros personalizáveis ---------- */
const PER = { dia: "Diário", semana: "Semanal", mes: "Mensal" };
const TIPOS = { numero: "Número", moeda: "Dinheiro (R$)", texto: "Texto", simnao: "Sim / Não" };
const TEMPLATES = [
  { nome: "Peso", periodo: "semana", campos: [{ nome: "Peso", tipo: "numero", unidade: "kg" }] },
  { nome: "Trades", periodo: "semana", campos: [{ nome: "Resultado", tipo: "moeda" }, { nome: "Operações", tipo: "numero" }, { nome: "Acertos", tipo: "numero" }], taxa: [1, 2] },
  { nome: "Sono", periodo: "dia", campos: [{ nome: "Horas dormidas", tipo: "numero", unidade: "h" }] },
  { nome: "Humor", periodo: "dia", campos: [{ nome: "Nota (1 a 5)", tipo: "numero" }, { nome: "Observação", tipo: "texto" }] },
  { nome: "Água", periodo: "dia", campos: [{ nome: "Copos", tipo: "numero", unidade: "copos" }] },
  { nome: "Leitura", periodo: "semana", campos: [{ nome: "Páginas lidas", tipo: "numero", unidade: "págs" }] },
  { nome: "Gastos", periodo: "mes", campos: [{ nome: "Total gasto", tipo: "moeda" }] }
];
const rgRef = {};           // período visível de cada registro
let draft = null;           // registro em edição
const fid = () => "f" + Math.random().toString(36).slice(2, 8);
const MS = ["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
function pKey(tr, d){ return tr.periodo === "dia" ? key(d) : tr.periodo === "semana" ? key(monday(d)) : d.getFullYear() + "-" + pad(d.getMonth() + 1); }
function pDate(tr, k){ return tr.periodo === "mes" ? new Date(+k.slice(0,4), +k.slice(5,7) - 1, 1) : parse(k); }
function pLabel(tr, k, long){
  const d = pDate(tr, k);
  if (tr.periodo === "dia") return long ? DN[d.getDay()] + ", " + d.getDate() + "/" + pad(d.getMonth()+1) : d.getDate() + "/" + pad(d.getMonth()+1);
  if (tr.periodo === "semana") { const e = addDays(d, 6); return long ? `semana de ${d.getDate()}/${pad(d.getMonth()+1)} a ${e.getDate()}/${pad(e.getMonth()+1)}` : `${d.getDate()}/${pad(d.getMonth()+1)}`; }
  return long ? MN[d.getMonth()] + " de " + d.getFullYear() : MS[d.getMonth()] + "/" + String(d.getFullYear()).slice(2);
}
function pShift(tr, d, n){ return tr.periodo === "dia" ? addDays(d, n) : tr.periodo === "semana" ? addDays(d, 7 * n) : new Date(d.getFullYear(), d.getMonth() + n, 1); }
const stamp = iso => { const d = new Date(iso); return d.toLocaleDateString("pt-BR") + " às " + pad(d.getHours()) + ":" + pad(d.getMinutes()); };
const hasV = v => v !== undefined && v !== null && v !== "";
function fmtV(c, v){
  if (!hasV(v)) return "—";
  if (c.tipo === "moeda") return fmtR(+v);
  if (c.tipo === "numero") return (+v).toLocaleString("pt-BR", { maximumFractionDigits: 2 }) + (c.unidade ? " " + c.unidade : "");
  if (c.tipo === "simnao") return v === "s" ? "Sim" : "Não";
  return String(v);
}
function trackerFromTemplate(t){
  const campos = t.campos.map(c => ({ id: fid(), ...c }));
  const tr = { id: "r" + Math.random().toString(36).slice(2, 8), nome: t.nome, periodo: t.periodo, campos };
  if (t.taxa) tr.taxa = { total: campos[t.taxa[0]].id, acertos: campos[t.taxa[1]].id };
  return tr;
}
function migrateRegistros(){
  if (Array.isArray(S.config.registros)) { S.logs.reg = S.logs.reg || {}; return; }
  S.config.registros = []; S.logs.reg = S.logs.reg || {};
  const sem = S.logs.semanas || {}, ks = Object.keys(sem);
  if (ks.length) {
    const peso = trackerFromTemplate(TEMPLATES[0]), tr = trackerFromTemplate(TEMPLATES[1]);
    const pv = {}, tv = {};
    for (const k of ks) {
      const r = sem[k];
      if (hasV(r.peso)) pv[k] = { v: { [peso.campos[0].id]: r.peso }, at: null };
      if (hasV(r.res) || hasV(r.ops) || hasV(r.acc)) {
        const v = {}; if (hasV(r.res)) v[tr.campos[0].id] = r.res; if (hasV(r.ops)) v[tr.campos[1].id] = r.ops; if (hasV(r.acc)) v[tr.campos[2].id] = r.acc;
        tv[k] = { v, at: null };
      }
    }
    if (Object.keys(pv).length) { S.config.registros.push(peso); S.logs.reg[peso.id] = pv; }
    if (Object.keys(tv).length) { S.config.registros.push(tr); S.logs.reg[tr.id] = tv; }
  }
  delete S.logs.semanas;
}
function fieldInput(tr, c, v){
  const a = `data-rf="${esc(c.id)}" aria-label="${esc(c.nome)}"`;
  if (c.tipo === "texto") return `<input ${a} value="${esc(v ?? "")}">`;
  if (c.tipo === "simnao") return `<select ${a}><option value="">—</option><option value="s"${v==="s"?" selected":""}>Sim</option><option value="n"${v==="n"?" selected":""}>Não</option></select>`;
  return `<input type="number" inputmode="decimal" step="${c.tipo==="moeda"?"0.01":"any"}" ${a} value="${esc(v ?? "")}">`;
}
function trackerStats(tr, entries){
  const ks = Object.keys(entries).sort(), out = [];
  const num = tr.campos.filter(c => c.tipo === "numero" || c.tipo === "moeda");
  for (const c of num.slice(0, 3)) {
    if (tr.taxa && (c.id === tr.taxa.total || c.id === tr.taxa.acertos)) continue;
    const vals = ks.map(k => entries[k].v[c.id]).filter(hasV).map(Number);
    if (!vals.length) continue;
    if (c.tipo === "moeda") out.push([fmtR(vals.reduce((a,b)=>a+b,0)), c.nome + " acumulado"]);
    else {
      const last = vals[vals.length-1], dlt = vals.length > 1 ? last - vals[0] : null;
      out.push([fmtV(c, last), dlt === null ? c.nome + " (último)" : `${c.nome}: ${dlt <= 0 ? "▼" : "▲"} ${Math.abs(dlt).toLocaleString("pt-BR",{maximumFractionDigits:2})}${c.unidade ? " " + c.unidade : ""} desde o início`]);
    }
  }
  if (tr.taxa) {
    const tot = ks.reduce((a,k)=>a+(+entries[k].v[tr.taxa.total]||0),0), acc = ks.reduce((a,k)=>a+(+entries[k].v[tr.taxa.acertos]||0),0);
    out.push([tot ? pc(acc/tot) : "—", `taxa de acerto geral (${acc}/${tot})`]);
  }
  out.push([String(ks.length), ks.length === 1 ? "registro" : "registros"]);
  return out;
}
function renderRegistros(){
  const regs = S.config.registros || [];
  $("#rg-editor").hidden = !draft;
  if (draft) renderEditor();
  if (!regs.length) {
    $("#rg-list").innerHTML = draft ? "" : `<div class="card"><h3>Nenhum registro ainda</h3><p class="mut">Registre o que fizer sentido para você: peso, sono, humor, leituras, gastos, resultados… Escolha um modelo ou crie do zero.</p><div class="chips">${TEMPLATES.map((t,i)=>`<button class="btn ghost" data-tpl="${i}">${esc(t.nome)}</button>`).join("")}<button class="btn" data-tpl="-1">Criar do zero</button></div></div>`;
    return;
  }
  $("#rg-list").innerHTML = regs.map(tr => {
    const ref = rgRef[tr.id] || today0(), k = pKey(tr, ref), ent = (S.logs.reg[tr.id] || {})[k];
    const entries = S.logs.reg[tr.id] || {}, isCur = k === pKey(tr, today0());
    let taxaLine = "";
    if (tr.taxa && ent) { const t = +ent.v[tr.taxa.total] || 0, a = +ent.v[tr.taxa.acertos] || 0; taxaLine = `<span class="pill">Taxa de acerto: ${t ? pc(a/t) : "—"} (${a}/${t})</span>`; }
    const hist = Object.keys(entries).sort().reverse();
    const chartF = tr.campos.find(c => c.tipo === "moeda") || tr.campos.find(c => c.tipo === "numero" && !(tr.taxa && (c.id === tr.taxa.total || c.id === tr.taxa.acertos)));
    return `<div class="card rg" data-rg="${esc(tr.id)}">
      <div class="flex" style="justify-content:space-between"><div><h3>${esc(tr.nome)}</h3><span class="mut">${PER[tr.periodo]}</span></div><button class="iconbtn" data-rgedit="${esc(tr.id)}" aria-label="Editar registro">✎</button></div>
      <div class="daynav" style="margin:12px 0 8px"><button class="iconbtn" data-rgnav="-1" aria-label="Período anterior">‹</button><div style="text-align:center;font-weight:600">${esc(pLabel(tr, k, true))}${isCur ? '<div class="mut">atual</div>' : ""}</div><button class="iconbtn" data-rgnav="1" aria-label="Próximo período"${isCur ? " disabled" : ""}>›</button></div>
      <form class="form" data-rgform="${esc(tr.id)}">${tr.campos.map(c => `<label>${esc(c.nome)}${c.unidade ? ` (${esc(c.unidade)})` : c.tipo === "moeda" ? " (R$)" : ""}${fieldInput(tr, c, ent && ent.v[c.id])}</label>`).join("")}<button class="btn" type="submit">Salvar</button></form>
      <p class="note">${ent && ent.at ? "Atualizado em " + esc(stamp(ent.at)) : ent ? "Registrado" : "Ainda sem registro neste período."} ${taxaLine}</p>
      ${hist.length ? `<div class="kpis" style="margin:10px 0 0">${trackerStats(tr, entries).map(([b,s])=>`<div class="kpi"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("")}</div>` : ""}
      ${chartF && hist.length > 1 ? `<div class="fig" style="height:170px"><svg data-rgchart="${esc(tr.id)}"></svg></div>` : ""}
      ${hist.length ? `<details style="margin-top:10px"><summary class="mut" style="cursor:pointer;padding:8px 0">Histórico (${hist.length})</summary><div style="overflow-x:auto"><table><thead><tr><th>Período</th>${tr.campos.map(c=>`<th class="${c.tipo==="texto"?"":"n"}">${esc(c.nome)}</th>`).join("")}${tr.taxa?'<th class="n">Taxa</th>':""}<th>Atualizado em</th></tr></thead><tbody>${hist.map(h => { const e = entries[h]; const t = tr.taxa ? (+e.v[tr.taxa.total]||0) : 0, a = tr.taxa ? (+e.v[tr.taxa.acertos]||0) : 0; return `<tr><td>${esc(pLabel(tr,h))}</td>${tr.campos.map(c=>`<td class="${c.tipo==="texto"?"":"n"}">${esc(fmtV(c, e.v[c.id]))}</td>`).join("")}${tr.taxa?`<td class="n">${t?pc(a/t):"—"}</td>`:""}<td class="mut" style="white-space:nowrap">${e.at?esc(stamp(e.at)):"—"}</td></tr>`; }).join("")}</tbody></table></div></details>` : ""}
    </div>`;
  }).join("") + `<div class="flex" style="margin-top:6px"><span class="mut">Adicionar modelo:</span>${TEMPLATES.map((t,i)=>`<button class="btn ghost" data-tpl="${i}" style="min-height:36px;padding:6px 12px">${esc(t.nome)}</button>`).join("")}</div>`;
  drawRgCharts();
}
function drawRgCharts(){
  const regs = S.config.registros || [];
  for (const svg of document.querySelectorAll("[data-rgchart]")) {
    const tr = regs.find(r => r.id === svg.dataset.rgchart), entries = S.logs.reg[tr.id] || {};
    const c = tr.campos.find(c => c.tipo === "moeda") || tr.campos.find(c => c.tipo === "numero" && !(tr.taxa && (c.id === tr.taxa.total || c.id === tr.taxa.acertos)));
    let acc = 0;
    const pts = Object.keys(entries).sort().filter(k => hasV(entries[k].v[c.id])).map(k => ({ l: pLabel(tr, k), y: c.tipo === "moeda" ? (acc += +entries[k].v[c.id]) : +entries[k].v[c.id] }));
    lineChart(svg, pts, v => c.tipo === "moeda" ? "R$ " + Math.round(v).toLocaleString("pt-BR") : v.toLocaleString("pt-BR", { maximumFractionDigits: 1 }) + (c.unidade ? " " + c.unidade : ""));
  }
}
function renderEditor(){
  const d = draft, nums = d.campos.filter(c => c.tipo === "numero");
  $("#rg-editor").innerHTML = `<h3>${d.id ? "Editar registro" : "Novo registro"}</h3>
    ${d.id ? "" : `<div class="chips" style="margin:10px 0"><span class="mut">Começar de um modelo:</span>${TEMPLATES.map((t,i)=>`<button class="btn ghost" data-dtpl="${i}" style="min-height:36px;padding:6px 12px">${esc(t.nome)}</button>`).join("")}</div>`}
    <div class="form" style="margin-top:8px"><label>Nome do registro<input id="rd-nome" value="${esc(d.nome)}" placeholder="Ex.: Sono, Peso, Vendas"></label>
    <label>Periodicidade<select id="rd-per">${Object.entries(PER).map(([k,v])=>`<option value="${k}"${k===d.periodo?" selected":""}>${v}</option>`).join("")}</select></label></div>
    <h3 style="margin:16px 0 6px;font-size:15px">O que registrar</h3>
    ${d.campos.map((c,i)=>`<div class="frow"><input value="${esc(c.nome)}" data-dc="${i}" data-k="nome" placeholder="Nome do campo" aria-label="Nome do campo"><select data-dc="${i}" data-k="tipo" aria-label="Tipo">${Object.entries(TIPOS).map(([k,v])=>`<option value="${k}"${k===c.tipo?" selected":""}>${v}</option>`).join("")}</select><input value="${esc(c.unidade||"")}" data-dc="${i}" data-k="unidade" placeholder="Unidade" aria-label="Unidade"${c.tipo==="numero"?"":" disabled"}><button class="iconbtn" data-dcdel="${i}" aria-label="Remover campo">✕</button></div>`).join("")}
    <button class="btn ghost" id="rd-add" style="margin-top:6px">+ Campo</button>
    ${nums.length >= 2 ? `<label class="switch" style="margin-top:10px">Calcular taxa de acerto<input type="checkbox" id="rd-taxa"${d.taxa?" checked":""}></label>
      ${d.taxa ? `<div class="form"><label>Total (tentativas)<select id="rd-tt">${nums.map(c=>`<option value="${esc(c.id)}"${c.id===d.taxa.total?" selected":""}>${esc(c.nome||"sem nome")}</option>`).join("")}</select></label><label>Acertos<select id="rd-ta">${nums.map(c=>`<option value="${esc(c.id)}"${c.id===d.taxa.acertos?" selected":""}>${esc(c.nome||"sem nome")}</option>`).join("")}</select></label></div>` : ""}` : ""}
    <div class="err" id="rd-err"></div>
    <div class="flex" style="margin-top:14px"><button class="btn" id="rd-save">Salvar registro</button><button class="btn ghost" id="rd-cancel">Cancelar</button>${d.id ? '<button class="btn danger" id="rd-del">Excluir</button>' : ""}</div>`;
}
function openDraft(t){
  if (t) { const tr = trackerFromTemplate(t); draft = { ...tr, id: null, _new: tr.id }; }
  else draft = { id: null, _new: "r" + Math.random().toString(36).slice(2, 8), nome: "", periodo: "dia", campos: [{ id: fid(), nome: "", tipo: "numero", unidade: "" }] };
  render(); window.scrollTo({ top: 0 });
}
$("#v-registros").addEventListener("click", e => {
  const t = e.target;
  const tpl = t.closest("[data-tpl]");
  if (tpl) { const i = +tpl.dataset.tpl; openDraft(i >= 0 ? TEMPLATES[i] : null); return; }
  const dt = t.closest("[data-dtpl]");
  if (dt) { const keep = draft._new; openDraft(TEMPLATES[+dt.dataset.dtpl]); draft._new = keep; return; }
  const ed = t.closest("[data-rgedit]");
  if (ed) { draft = clone(S.config.registros.find(r => r.id === ed.dataset.rgedit)); render(); window.scrollTo({ top: 0 }); return; }
  const nav = t.closest("[data-rgnav]");
  if (nav) { const id = nav.closest("[data-rg]").dataset.rg, tr = S.config.registros.find(r => r.id === id); rgRef[id] = pShift(tr, rgRef[id] || today0(), +nav.dataset.rgnav); render(); return; }
  if (t.id === "rd-add") { draft.campos.push({ id: fid(), nome: "", tipo: "numero", unidade: "" }); renderEditor(); return; }
  const del = t.closest("[data-dcdel]");
  if (del) { const c = draft.campos.splice(+del.dataset.dcdel, 1)[0]; if (draft.taxa && (draft.taxa.total === c.id || draft.taxa.acertos === c.id)) delete draft.taxa; renderEditor(); return; }
  if (t.id === "rd-cancel") { draft = null; render(); return; }
  if (t.id === "rd-del") {
    if (!t._arm) { t._arm = true; t.textContent = "Apaga o registro e o histórico. Tocar de novo"; setTimeout(() => { t._arm = false; t.textContent = "Excluir"; }, 4000); return; }
    S.config.registros = S.config.registros.filter(r => r.id !== draft.id); delete S.logs.reg[draft.id];
    draft = null; persist(); render(); toast("Registro excluído"); return;
  }
  if (t.id === "rd-save") {
    draft.nome = $("#rd-nome").value.trim(); draft.periodo = $("#rd-per").value;
    const campos = draft.campos.filter(c => c.nome.trim());
    const err = !draft.nome ? "Dê um nome ao registro." : !campos.length ? "Adicione pelo menos um campo com nome." : (draft.taxa && draft.taxa.total === draft.taxa.acertos) ? "Escolha campos diferentes para total e acertos." : "";
    $("#rd-err").textContent = err; if (err) return;
    const tr = { id: draft.id || draft._new, nome: draft.nome, periodo: draft.periodo, campos: campos.map(c => ({ id: c.id, nome: c.nome.trim(), tipo: c.tipo, ...(c.tipo === "numero" && c.unidade ? { unidade: c.unidade.trim() } : {}) })) };
    if (draft.taxa && campos.some(c => c.id === draft.taxa.total) && campos.some(c => c.id === draft.taxa.acertos)) tr.taxa = { ...draft.taxa };
    const i = S.config.registros.findIndex(r => r.id === tr.id);
    if (i >= 0) {
      if (S.config.registros[i].periodo !== tr.periodo && Object.keys(S.logs.reg[tr.id] || {}).length) { $("#rd-err").textContent = "Não dá para mudar a periodicidade de um registro que já tem histórico. Crie um novo."; return; }
      S.config.registros[i] = tr;
    } else { S.config.registros.push(tr); S.logs.reg[tr.id] = {}; }
    draft = null; persist(); render(); toast("Registro salvo");
  }
});
$("#v-registros").addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.dc !== undefined) { draft.campos[+t.dataset.dc][t.dataset.k] = t.value; if (t.dataset.k === "tipo") renderEditor(); }
  if (t.id === "rd-nome") draft.nome = t.value;
});
$("#v-registros").addEventListener("change", e => {
  const t = e.target;
  if (t.id === "rd-per") draft.periodo = t.value;
  if (t.id === "rd-taxa") { const nums = draft.campos.filter(c => c.tipo === "numero"); draft.taxa = t.checked ? { total: nums[0].id, acertos: nums[1].id } : null; if (!t.checked) delete draft.taxa; renderEditor(); }
  if (t.id === "rd-tt") draft.taxa.total = t.value;
  if (t.id === "rd-ta") draft.taxa.acertos = t.value;
});
$("#v-registros").addEventListener("submit", e => {
  const f = e.target.closest("[data-rgform]"); if (!f) return;
  e.preventDefault();
  const tr = S.config.registros.find(r => r.id === f.dataset.rgform), k = pKey(tr, rgRef[tr.id] || today0());
  const v = {};
  for (const el of f.querySelectorAll("[data-rf]")) { const c = tr.campos.find(x => x.id === el.dataset.rf); const raw = el.value.trim(); if (raw === "") continue; v[c.id] = (c.tipo === "numero" || c.tipo === "moeda") ? Number(raw) : raw; }
  if (tr.taxa && hasV(v[tr.taxa.total]) && hasV(v[tr.taxa.acertos]) && v[tr.taxa.acertos] > v[tr.taxa.total]) { toast("Os acertos não podem passar do total"); return; }
  S.logs.reg[tr.id] = S.logs.reg[tr.id] || {};
  if (Object.keys(v).length) { const at = new Date().toISOString(); S.logs.reg[tr.id][k] = { v, at }; toast("Salvo em " + stamp(at)); }
  else { delete S.logs.reg[tr.id][k]; toast("Registro do período apagado"); }
  persist(); render();
});

const AGRP = { rotina: "Rotina", conta: "Conta e sincronização", notif: "Notificações", aparencia: "Aparência", backup: "Backup", pdf: "Imprimir", tutorial: "Tutorial", sobre: "Sobre o app" };
const bkAtrasado = () => { const t = today0(), lb = S.meta.lastBackup ? new Date(S.meta.lastBackup) : null, started = parse(S.config.inicio || key(t)); return (lb ? (Date.now() - lb) : (t - started)) > 7 * 86400000; };
const SVGI = {
  bell: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/></svg>',
  bellOff: '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.7 3A6 6 0 0 1 18 8c0 2.3.3 4.1.8 5.5"/><path d="M17 17H3s3-2 3-9a4.7 4.7 0 0 1 .3-1.7"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/><path d="m2 2 20 20"/></svg>',
  edit: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.4 3.6a2.1 2.1 0 1 1 3 3L7 19l-4 1 1-4z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M10 11v6M14 11v6"/></svg>'
};
function renderAjustes(){
  const grp = sub && AGRP[sub] ? sub : null;
  $("#amenu").hidden = !!grp; $("#agrp").hidden = !grp;
  if (!grp) {
    const bk = bkAtrasado(), sm = $("#as-backup");
    sm.textContent = bk ? "Faz mais de uma semana desde o último backup" : "Salvar e restaurar seus dados"; sm.classList.toggle("warn", bk);
    $("#as-casal").textContent = typeof C !== "undefined" && C.casal ? "Conectado com " + (C.parNome || "alguém") : "Compartilhe sua rotina com alguém";
    $("#as-conta").textContent = SY.on ? "Sincronização ligada · Kairoz também no computador" : "Use o Kairoz também no computador";
    $("#as-aparencia").textContent = "Tema " + ({ auto: "automático", light: "claro", dark: "escuro" })[pref || "auto"] + " · frase do dia " + (S.config.frases === false ? "desligada" : "ligada");
    return;
  }
  $("#agt").textContent = AGRP[grp];
  Object.keys(AGRP).forEach(k => $("#a-" + k).hidden = k !== grp);
  if (grp === "rotina") {
    const order = [1,2,3,4,5,6,0], Dn = i => DN[i][0].toUpperCase() + DN[i].slice(1);
    $("#eday-sel").innerHTML = order.map(i => `<option value="${i}"${i===eDay?" selected":""}>${Dn(i)}</option>`).join("");
    $("#ecopyto").innerHTML = order.filter(i=>i!==eDay).map(i=>`<option value="${i}">${Dn(i)}</option>`).join("");
    renderRotinaExtras();
    $("#elist").innerHTML = ASem()[eDay].map((b,i) => `<div class="erow2">
      <div class="et"><b>${esc(b.titulo)}</b><span>${esc(b.ini)}${b.fim && b.fim !== b.ini ? " – " + esc(b.fim) : ""}${repTxt(b, eDay) ? " · " + repTxt(b, eDay) : ""}${b.meta ? " · meta: " + esc(b.meta) : b.livre ? " · não conta" : ""}</span></div>
      <button class="ib${b.notif ? " on" : ""}" data-bell="${i}" aria-label="${b.notif ? "Aviso ligado" : "Aviso desligado"}: ${esc(b.titulo)}">${b.notif ? SVGI.bell : SVGI.bellOff}</button>
      <button class="ib" data-edit="${i}" aria-label="Editar ${esc(b.titulo)}">${SVGI.edit}</button>
      <button class="ib del" data-del="${i}" aria-label="Apagar ${esc(b.titulo)}">${SVGI.trash}</button></div>`).join("") || '<p class="mut" style="padding:12px 14px;margin:0">Nenhuma atividade neste dia.</p>';
  }
  if (grp === "conta") { renderSync(); $("#sy-inst").hidden = isNative || !instalarEv; }
  if (grp === "notif") {
    const N = S.config.notif;
    $("#n-on").checked = !!N.on; $("#n-min").value = String(N.min || 0); $("#n-hora").checked = !!N.hora;
    $("#n-min").disabled = $("#n-hora").disabled = !N.on;
    const titles = {};
    S.config.semana.forEach(day => day.forEach(b => { if (b.titulo === "Dormir") return; (titles[b.titulo] = titles[b.titulo] || []).push(b); }));
    (S.config.extras || []).forEach(b => (titles[b.titulo] = titles[b.titulo] || []).push(b));
    $("#n-list").innerHTML = Object.entries(titles).sort((a,b)=>a[0].localeCompare(b[0],"pt-BR")).map(([t, arr]) => {
      const on = arr.every(b => b.notif), some = arr.some(b => b.notif);
      return `<label class="switch">${esc(t)}${some && !on ? ' <span class="mut">(alguns dias)</span>' : ""}<input type="checkbox" data-nt="${esc(t)}"${on?" checked":""}${N.on?"":" disabled"}></label>`;
    }).join("");
    $("#n-exact").hidden = !LN; $("#n-test").hidden = !LN;
    if (!LN) setNStatus("As notificações funcionam no app instalado no Android.");
    else LN.getPending().then(p => setNStatus(N.on ? `${p.notifications.length} avisos programados no aparelho.` : "Notificações desligadas.")).catch(()=>{});
  }
  if (grp === "backup") {
    const lb = S.meta.lastBackup;
    $("#bk-warn").hidden = !bkAtrasado();
    $("#bk-last").textContent = lb ? "Último backup: " + new Date(lb).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "Nenhum backup feito ainda.";
  }
  if (grp === "aparencia") { $("#g-nome").value = S.config.usuario || ""; $("#g-tema").value = pref || "auto"; $("#g-frases").checked = S.config.frases !== false; }
}
/* editar atividade: serve para a rotina e para um dia específico */
const DURS = [5,10,15,20,25,30,45,60,75,90,105,120,180,240,300,360,420,480,540,600,660,720];
const durTxt = m => m < 60 ? m + " min" : (m % 60 ? Math.floor(m/60) + "h" + pad(m % 60) : (m/60) + (m === 60 ? " hora" : " horas"));
function conflitos(lista, x){
  const a1 = toMin(x.ini), a2 = Math.max(toMin(x.fim), a1 + 1);
  return lista.filter(o => o !== x && o.id !== x.id && (() => { const b1 = toMin(o.ini), b2 = Math.max(toMin(o.fim), b1 + 1); return a1 < b2 && b1 < a2; })());
}
function abrirAtividade(o, rascunho){
  // o = { lista, idx, pontual, onSave(novo), quando }
  const novo = o.idx < 0, orig = novo ? null : o.lista[o.idx];
  const b = rascunho || (novo ? { ini: "", fim: "", titulo: "", notif: true } : { ...orig });
  const N = S.config.notif, avMin = b.avMin !== undefined ? b.avMin : (N.min || 0), avHora = b.avHora !== undefined ? b.avHora : !!N.hora;
  const minOpts = [[0,"não avisar antes"],[5,"5 min antes"],[10,"10 min antes"],[15,"15 min antes"],[30,"30 min antes"],[60,"1 hora antes"]];
  const dur0 = b.ini && b.fim ? Math.max(0, toMin(b.fim) - toMin(b.ini)) : 30;
  const durOpts = d => { const L = DURS.includes(d) || d === 0 ? DURS : [...DURS, d].sort((x,y)=>x-y); return `<option value="0"${d===0?" selected":""}>sem duração</option>` + L.map(m => `<option value="${m}"${m===d?" selected":""}>${durTxt(m)}</option>`).join(""); };
  modal({ title: novo ? "Nova atividade" : "Editar atividade", html: `
    ${o.quando ? `<p class="mut" style="margin:-4px 0 8px;font-size:13px">${esc(o.quando)}</p>` : ""}
    <label>Atividade<input id="ea-t" value="${esc(b.titulo)}" maxlength="60" placeholder="ex.: Academia"></label>
    <div class="form"><label>Início<input type="time" id="ea-i" value="${esc(b.ini)}"></label><label>Fim<input type="time" id="ea-f" value="${esc(b.fim)}"></label></div>
    <label>Duração<select id="ea-d">${durOpts(dur0)}</select></label>
    <label class="switch" style="margin-top:12px">Notificar esta atividade<input type="checkbox" id="ea-n"${b.notif ? " checked" : ""}></label>
    <div id="ea-nbox"${b.notif ? "" : " hidden"}>
      <label class="switch">Avisar antes<select id="ea-na" style="width:auto">${minOpts.map(([v,t])=>`<option value="${v}"${v===avMin?" selected":""}>${t}</option>`).join("")}</select></label>
      <label class="switch">Avisar na hora de começar<input type="checkbox" id="ea-nh"${avHora ? " checked" : ""}></label>
    </div>
    ${o.wd !== undefined ? `<label>Repetição<select id="ea-r"><option value="semanal">Toda semana</option><option value="quinzenal">A cada 2 semanas</option><option value="mensal">Uma vez por mês</option></select></label>
    <div id="ea-rq" hidden><label>Acontece na semana de<input type="date" id="ea-ref"></label><p class="note" id="ea-prox" style="margin-top:0"></p></div>
    <div id="ea-rm" hidden><label>Qual ${esc(DN[o.wd])} do mês<select id="ea-nth">${Object.entries(NTH).map(([v,t]) => `<option value="${v}">${t} ${esc(DN[o.wd])} do mês</option>`).join("")}</select></label></div>` : ""}
    <label>Plano (opcional)<input id="ea-p" value="${esc(b.plano || "")}" placeholder="ex.: se der 13h45, visto a roupa do treino"></label>
    <div class="err" id="ea-err"></div>`,
    buttons: [{ t: "Cancelar", cls: "ghost" }, { t: "Salvar", fn: () => {
      const t = $("#ea-t").value.trim(), ini = $("#ea-i").value, fim = $("#ea-f").value || ini;
      const err = !t ? "Dê um nome à atividade." : !ini ? "Escolha o horário de início." : fim < ini ? "O fim precisa ser depois do início." : "";
      $("#ea-err").textContent = err; if (err) return false;
      const d = { ...b, titulo: t, ini, fim, notif: $("#ea-n").checked };
      const am = +$("#ea-na").value, ah = $("#ea-nh").checked;
      if (d.notif && !am && !ah) { $("#ea-err").textContent = "Escolha avisar antes, na hora ou desligue a notificação."; return false; }
      if (am !== (N.min || 0)) d.avMin = am; else delete d.avMin;
      if (ah !== !!N.hora) d.avHora = ah; else delete d.avHora;
      const pl = $("#ea-p").value.trim(); if (pl) d.plano = pl; else delete d.plano;
      if (o.wd !== undefined) {
        const r = $("#ea-r").value; delete d.rep; delete d.ref; delete d.nth;
        if (r === "quinzenal") { const rf = $("#ea-ref").value; if (!rf) { $("#ea-err").textContent = "Escolha uma semana em que a atividade acontece."; return false; } d.rep = r; d.ref = key(addDays(monday(parse(rf)), (o.wd + 6) % 7)); }
        if (r === "mensal") { d.rep = r; d.nth = +$("#ea-nth").value; }
      }
      const salvar = () => {
        let x;
        if (novo) { x = { id: uid(), cat: "pessoal", ...d }; if (o.pontual) x.pontual = true; o.lista.push(x); }
        else { x = orig; ["avMin","avHora","plano"].forEach(k => delete x[k]); Object.assign(x, d, { id: orig.id }); }
        o.lista.sort((p,q) => p.ini.localeCompare(q.ini));
        o.onSave(novo); toast(novo ? "Atividade adicionada" : "Atividade salva");
      };
      let cf = conflitos(o.lista, novo ? d : { ...d, id: orig.id });
      if (d.substitui) cf = cf.filter(c => c.titulo !== d.substitui);
      if (o.wd !== undefined && (d.rep || "semanal") !== "semanal") { const ds = []; for (let i = 0, dd = addDays(monday(today0()), (o.wd + 6) % 7); i < 10; i++, dd = addDays(dd, 7)) if (ocorre(d, dd)) ds.push(dd); cf = cf.filter(c => ds.some(dd => ocorre(c, dd))); }
      if (cf.length) {
        setTimeout(() => modal({ title: "Conflito de horário", html: `<p class="mut" style="margin:0 0 8px">“${esc(t)}” (${esc(ini)}${fim !== ini ? "–" + esc(fim) : ""}) cai no mesmo horário de:</p>` + cf.map(c => `<div class="nx"><span>${esc(c.titulo)}</span><b>${esc(c.ini)}${c.fim !== c.ini ? "–" + esc(c.fim) : ""}</b></div>`).join("") + `<p class="mut" style="margin:10px 0 0">Salvar mesmo assim?</p>`,
          buttons: [{ t: "Ajustar horário", cls: "ghost", fn: () => { setTimeout(() => abrirAtividade(o, d), 0); } }, { t: "Salvar assim", fn: salvar }] }), 0);
        return;
      }
      salvar();
    } }],
    onopen: () => setTimeout(() => {
      const I = $("#ea-i"), F = $("#ea-f"), D = $("#ea-d");
      const porDur = () => { if (!I.value) return; const dm = +D.value; F.value = toMin(I.value) + dm >= 1440 ? "23:59" : toHM(toMin(I.value) + dm); };
      I.onchange = I.oninput = () => { if (!F.value || novo && !F._mexeu) { D.value = D.value || "30"; } porDur(); };
      D.onchange = () => porDur();
      $("#ea-n").onchange = e => { $("#ea-nbox").hidden = !e.target.checked; };
      if (o.wd !== undefined) {
        const R = $("#ea-r"), proxTxt = () => {
          const rf = $("#ea-ref").value; if (!rf) { $("#ea-prox").textContent = ""; return; }
          const b0 = { rep: "quinzenal", ref: key(addDays(monday(parse(rf)), (o.wd + 6) % 7)) }, L = [];
          for (let dd = addDays(monday(today0()), (o.wd + 6) % 7); L.length < 4; dd = addDays(dd, 7)) if (dd >= today0() && ocorre(b0, dd)) L.push(pad(dd.getDate()) + "/" + pad(dd.getMonth() + 1));
          $("#ea-prox").textContent = "Próximas: " + L.join(", ");
        };
        const mostra = () => { $("#ea-rq").hidden = R.value !== "quinzenal"; $("#ea-rm").hidden = R.value !== "mensal"; proxTxt(); };
        R.value = b.rep || "semanal"; $("#ea-nth").value = String(b.nth || 1);
        if (b.ref) $("#ea-ref").value = b.ref; else { let dd = addDays(monday(today0()), (o.wd + 6) % 7); if (dd < today0()) dd = addDays(dd, 7); $("#ea-ref").value = key(dd); }
        R.onchange = mostra; $("#ea-ref").onchange = proxTxt; mostra();
      }
      F.onchange = F.oninput = () => {
        F._mexeu = true; if (!I.value || !F.value) return;
        const dm = toMin(F.value) - toMin(I.value); if (dm < 0) return;
        if (![...D.options].some(op => +op.value === dm)) D.innerHTML = durOpts(dm);
        D.value = String(dm);
      };
      if (novo && !rascunho) $("#ea-t").focus();
    }, 50) });
}
function editarAtividade(i){
  abrirAtividade({ lista: ASem()[eDay], idx: i, wd: eDay, quando: alvoNome() + " · " + DN[eDay], onSave: () => cfgChanged() });
}
function infoAtividade(id){
  const b = itemsFor(dDay).find(z => z.id === id); if (!b) return;
  const done = doneSet(dDay).has(id), N = S.config.notif;
  const dm = b.fim && b.fim > b.ini ? toMin(b.fim) - toMin(b.ini) : 0;
  const bMin = b.avMin !== undefined ? b.avMin : (N.min || 0), bHora = b.avHora !== undefined ? b.avHora : !!N.hora;
  const aviso = !N.on || !b.notif ? "desligado" : [bMin > 0 ? (bMin >= 60 ? "1 hora" : bMin + " min") + " antes" : "", bHora ? "na hora" : ""].filter(Boolean).join(" e ") || "desligado";
  const linha = (k, v) => v ? `<div class="nx"><span>${k}</span><b>${esc(v)}</b></div>` : "";
  const naRotina = !b.pontual && S.config.semana[dDay.getDay()].some(z => z.id === id);
  const bts = [{ t: "Fechar", cls: "ghost" }, { t: naRotina ? "Editar só neste dia" : "Editar", cls: naRotina ? "ghost" : "", fn: () => { setTimeout(() => editarNoDia(id), 0); } }];
  if (naRotina) bts.push({ t: "Editar na rotina", fn: () => { setTimeout(() => { eDay = dDay.getDay(); const L = S.config.semana[eDay]; abrirAtividade({ lista: L, idx: L.findIndex(z => z.id === id), wd: eDay, quando: "Rotina de " + DN[eDay], onSave: () => cfgChanged() }); }, 0); } });
  modal({ title: b.titulo, html: `<p class="mut" style="margin:-4px 0 10px;font-size:13px">${esc(DN[dDay.getDay()] + ", " + dDay.getDate() + " de " + MN[dDay.getMonth()])}${b.pontual ? " · só neste dia" : ""}</p>` +
    linha("Horário", b.ini + (b.fim && b.fim !== b.ini ? " – " + b.fim : "")) + linha("Duração", dm ? durTxt(dm) : "") + linha("Aviso", aviso) +
    linha("Plano", b.plano || "") + linha("Adicionada por", b.autor || "") + linha("Situação", done ? "feita ✓" : "a fazer"), buttons: bts });
}
function editarNoDia(id){
  const L = dayList(dDay), i = id ? L.findIndex(z => z.id === id) : -1;
  abrirAtividade({ lista: L, idx: i, pontual: true, quando: "Só em " + DN[dDay.getDay()] + ", " + dDay.getDate() + " de " + MN[dDay.getMonth()], onSave: () => dayChanged() });
}
function render(){
  if (!S || !S.config) return;
  ({inicio:renderInicio, revisao:renderRevisao, hoje:renderHoje, semana:renderSemana, mes:renderMes, metas:renderMetas, registros:renderRegistros, ajustes:renderAjustes, casal:renderCasal, guia:renderGuia})[view]();
}
const cfgChanged = () => { persist(); reschedule(); render(); };
let eAlvo = "", eModo = null;
function ASem(){ const m = eAlvo && (S.config.modelos || []).find(x => x.id === eAlvo); if (!m) eAlvo = ""; return m ? m.semana : S.config.semana; }
const alvoNome = () => { const m = eAlvo && (S.config.modelos || []).find(x => x.id === eAlvo); return m ? "Modelo “" + m.nome + "”" : "Rotina"; };

/* ---------- configuração inicial ---------- */
function showOnb(step){
  $("#onb").hidden = false;
  ["home","wiz","mod"].forEach(k => $("#onb-"+k).hidden = k !== step);
  $("#onb").scrollTop = 0;
}
function finishOnb(config, data){
  S = data || blank();
  if (config) S.config = config;
  const nm = $("#onb-nome").value.trim();
  if (nm) S.config.usuario = nm;
  migrateRegistros();
  persist(true);
  $("#onb").hidden = true;
  S.meta = S.meta || {}; migNotif(); migExtras();
  dDay = today0(); setView("inicio"); initNotif();
  toast("Rotina pronta. Bom começo!");
  setTimeout(abertura, 900);
}
function daysPicker(el, def){ el.innerHTML = [1,2,3,4,5,6,0].map(d=>`<label><input type="checkbox" value="${d}"${def.includes(d)?" checked":""}><span>${DS[d]}</span></label>`).join(""); }
daysPicker($("#w-trab-d"), [1,2,3,4,5]); daysPicker($("#w-tre-d"), [2,4,6]); daysPicker($("#w-est-d"), []);
const picked = sel => [...document.querySelectorAll(sel + " input:checked")].map(i => +i.value);
$("#onb").addEventListener("click", e => {
  const g = e.target.closest("[data-go]"); if (!g) return;
  $("#onb-err").textContent = "";
  if (g.dataset.go === "rest") { $("#onb-file").click(); return; }
  if (g.dataset.go === "conta") { onbEntrar(); return; }
  showOnb(g.dataset.go === "wiz" ? "wiz" : g.dataset.go === "mod" ? "mod" : "home");
});
$("#onb-file").addEventListener("change", async e => {
  const f = e.target.files[0]; e.target.value = ""; if (!f) return;
  try { const d = await readBackupFile(f); finishOnb(null, d); toast("Backup restaurado"); }
  catch (err) { $("#onb-err").textContent = "Esse arquivo não é um backup válido do Kairoz."; }
});
$("#w-ok").onclick = () => {
  const w = { acorda: $("#w-acorda").value, dorme: $("#w-dorme").value, trabD: picked("#w-trab-d"), trabI: $("#w-trab-i").value, trabF: $("#w-trab-f").value,
    treD: picked("#w-tre-d"), treH: $("#w-tre-h").value, treM: Math.max(10, +$("#w-tre-m").value || 60),
    estD: picked("#w-est-d"), estH: $("#w-est-h").value, estM: Math.max(10, +$("#w-est-m").value || 60),
    leit: $("#w-leit").checked, med: $("#w-med").checked, plan: $("#w-plan").checked };
  const err = !w.acorda || !w.dorme ? "Preencha os horários de acordar e dormir." : (w.trabD.length && (!w.trabI || !w.trabF || w.trabF <= w.trabI)) ? "O fim do trabalho precisa ser depois do começo." : "";
  $("#w-err").textContent = err; if (err) return;
  finishOnb(fromWizard(w));
};
$("#mod-list").innerHTML = MODELOS.map(m => `<button class="opt" data-mod="${m.id}"><i>▦</i><div><b>${esc(m.nome)}</b><span>${esc(m.desc)}</span></div></button>`).join("");
$("#mod-list").addEventListener("click", e => {
  const b = e.target.closest("[data-mod]"); if (!b) return;
  const m = MODELOS.find(x => x.id === b.dataset.mod);
  finishOnb(newConfig(fromSpec(m.spec), clone(m.metas)));
});


/* ---------- guia de primeiro uso ---------- */
async function renderGuide(){
  const st = S.meta.guia || {};
  let perm = "—";
  if (LN) { try { perm = (await LN.checkPermissions()).display; } catch(e) {} }
  const ok = v => v ? '<span class="gok">✓</span>' : '<span class="gno">•</span>';
  $("#i-guide-list").innerHTML = `
    <div class="gstep">${ok(perm === "granted")}<div><b>Permitir notificações</b><span>Para receber os avisos das atividades.</span></div>${perm === "granted" || !LN ? "<span></span>" : '<button class="btn ghost" data-guide="perm">Permitir</button>'}</div>
    <div class="gstep">${ok(st.exato)}<div><b>Horário exato</b><span>Para o aviso chegar no minuto certo.</span></div>${LN ? '<button class="btn ghost" data-guide="exato">Abrir</button>' : "<span></span>"}</div>
    <div class="gstep">${ok(st.bateria)}<div><b>Bateria sem restrições</b><span>Configurações → Apps → Kairoz → Bateria → Sem restrições. Sem isso, alguns celulares bloqueiam os avisos.</span></div><button class="btn ghost" data-guide="bateria">${st.bateria ? "Feito" : "Já fiz"}</button></div>
    <div class="gstep">${ok(st.teste)}<div><b>Testar um aviso</b><span>Chega em 5 segundos.</span></div>${LN ? '<button class="btn ghost" data-guide="teste">Testar</button>' : "<span></span>"}</div>`;
}
$("#i-guide").addEventListener("click", async e => {
  if (e.target.id === "i-guide-ok") { S.meta.guiaOk = true; persist(); toast("Avisos configurados ✓"); setView("inicio"); setTimeout(() => fraseHoje(), 300); return; }
  if (e.target.id === "i-guide-later") { S.meta.guiaAte = Date.now() + 7 * 86400000; persist(); toast("Vou lembrar em 7 dias"); setView("inicio"); setTimeout(() => fraseHoje(), 300); return; }
  const b = e.target.closest("[data-guide]"); if (!b) return;
  S.meta.guia = S.meta.guia || {};
  const g = b.dataset.guide;
  try {
    if (g === "perm") { await LN.requestPermissions(); reschedule(); }
    if (g === "exato") { S.meta.guia.exato = true; await LN.changeExactNotificationSetting(); }
    if (g === "bateria") S.meta.guia.bateria = true;
    if (g === "teste") { S.meta.guia.teste = true; await LN.schedule({ notifications: [{ id: 999, title: "Kairoz", body: "Notificações funcionando ✓", channelId: "rotina", schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true } }] }); toast("Aviso de teste em 5 segundos"); }
  } catch(err) {}
  persist(); renderGuide();
});

/* ---------- aviso de versão nova ---------- */
let novaVersao = 0;
async function checkUpdate(){
  if (!isNative || !window.capacitorApp) return;
  try {
    let c = null;
    try { c = JSON.parse(localStorage.getItem("kairoz-upd") || "null"); } catch(e) {}
    let tag = c && c.em && Date.now() - c.em < 10 * 60000 ? c.tag : null;
    if (!tag) {
      try {
        const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 6000);
        const r = await fetch("https://api.github.com/repos/iago197/kairoz/releases/latest?t=" + Date.now(), { headers: { Accept: "application/vnd.github+json" }, cache: "no-store", signal: ctl.signal });
        clearTimeout(to);
        if (r.ok) { tag = (await r.json()).tag_name || ""; try { localStorage.setItem("kairoz-upd", JSON.stringify({ em: Date.now(), tag })); } catch(e) {} }
      } catch(e) {}
      if (!tag && c) tag = c.tag;
      if (!tag) return;
    }
    const remoto = +String(tag).split(".")[1] || 0, local = +(await capacitorApp.App.getInfo()).build || 0;
    novaVersao = remoto > local ? remoto : 0;
    if (novaVersao && view === "inicio") render();
  } catch(e) {}
}

/* ---------- revisão semanal guiada ---------- */
let rvMon = null;
function revWeek(){ const t = today0(), wd = t.getDay(); return monday(wd === 6 || wd === 0 ? t : addDays(t, -7)); }
function actStats(endDay, days){
  const m = {};
  for (let i = 0; i < days; i++) {
    const d = addDays(endDay, -i); if (d > today0() || key(d) < (S.config.inicio || "")) continue;
    const done = doneSet(d);
    for (const b of itemsFor(d).filter(counts)) { const k = b.titulo; m[k] = m[k] || { t: 0, f: 0 }; m[k].t++; if (done.has(b.id)) m[k].f++; }
  }
  return Object.entries(m).filter(([, v]) => v.t >= 2).map(([nome, v]) => ({ nome, ...v, p: v.f / v.t }));
}
function renderRevisao(){
  const mon = rvMon || revWeek(), end = addDays(mon, 6), k = key(mon);
  $("#rv-sub").textContent = `${mon.getDate()}/${pad(mon.getMonth()+1)} a ${end.getDate()}/${pad(end.getMonth()+1)}`;
  const w = rangeStats(mon, 7), si = streakInfo();
  const metaN = S.config.metas.reduce((a,g)=>a+Math.min(w.metas[g.nome]||0,metaAlvo(g,w,1)),0), metaT = S.config.metas.reduce((a,g)=>a+metaAlvo(g,w,1),0);
  $("#rv-kpis").innerHTML = `<div class="kpi"><b>${pc(w.pct)}</b><span>da rotina cumprida</span></div><div class="kpi"><b>${w.done}/${w.total}</b><span>atividades feitas</span></div><div class="kpi"><b>${metaN}/${metaT}</b><span>metas da semana</span></div><div class="kpi"><b>${si.n}</b><span>dias de sequência</span></div>`;
  const st = actStats(end, 28).sort((a,b) => a.p - b.p);
  const row = a => `<div class="nx"><span>${esc(a.nome)}</span><b>${a.f}/${a.t} · ${pc(a.p)}</b></div>`;
  const piores = st.filter(a => a.p < 1).slice(0, 5), melhores = st.slice().reverse().filter(a => a.p >= 0.5).slice(0, 3);
  $("#rv-acts").innerHTML = st.length ? `<h3>Mais puladas (últimas 4 semanas)</h3>${piores.map(row).join("") || '<p class="mut">Nenhuma atividade pulada. Excelente!</p>'}<h3 style="margin-top:14px">Mais consistentes</h3>${melhores.map(row).join("") || '<p class="mut">Ainda sem dados suficientes.</p>'}<p class="note">Atividade que quase nunca acontece é candidata a mudar de horário, ficar mais curta ou sair da rotina.</p>` : '<h3>Atividades</h3><p class="mut">Ainda não há dados suficientes. Use o app por alguns dias.</p>';
  const r = (S.revisoes && S.revisoes[k]) || {};
  $("#rv-f").value = r.f || ""; $("#rv-t").value = r.t || ""; $("#rv-a").value = r.a || "";
  $("#rv-saved").textContent = r.at ? "Revisão salva em " + new Date(r.at).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "";
  const ant = Object.keys(S.revisoes || {}).filter(x => x !== k).sort().reverse().slice(0, 8);
  $("#rv-hist").hidden = !ant.length;
  $("#rv-hist").innerHTML = ant.length ? `<h3>Revisões anteriores</h3>` + ant.map(x => { const v = S.revisoes[x], d = parse(x); return `<details><summary>Semana de ${d.getDate()}/${pad(d.getMonth()+1)}</summary><p><b>Funcionou:</b> ${esc(v.f || "—")}</p><p><b>Travou:</b> ${esc(v.t || "—")}</p><p><b>Ajustar:</b> ${esc(v.a || "—")}</p></details>`; }).join("") : "";
}
$("#rv-save").onclick = () => {
  const k = key(rvMon || revWeek()); S.revisoes = S.revisoes || {};
  S.revisoes[k] = { f: $("#rv-f").value.trim(), t: $("#rv-t").value.trim(), a: $("#rv-a").value.trim(), at: new Date().toISOString() };
  persist(); render(); toast("Revisão salva");
};
$("#rv-prev").onclick = () => { rvMon = addDays(rvMon || revWeek(), -7); render(); };
$("#rv-next").onclick = () => { rvMon = addDays(rvMon || revWeek(), 7); render(); };
$("#i-clean").addEventListener("click", e => {
  if (e.target.id === "i-clean-yes") { withUndo("Blocos básicos removidos da rotina", () => { S.config.semana = S.config.semana.map(day => day.filter(b => !BASICO.test(b.titulo.trim()))); S.meta.limpeza = true; }); persist(); reschedule(); render(); }
  if (e.target.id === "i-clean-no") { S.meta.limpeza = true; persist(); render(); }
});
$("#dlist").addEventListener("toggle", e => { if (e.target.matches && e.target.matches("details.past")) dPastOpen = e.target.open; }, true);

/* ---------- eventos ---------- */
function setView(v){
  view = v;
  const tab = v === "mes" || v === "revisao" ? "semana" : v === "guia" ? "ajustes" : v;
  document.querySelectorAll("nav.tabs button").forEach(x => x.setAttribute("aria-selected", x.dataset.v === tab));
  document.querySelectorAll("section[id^=v-]").forEach(s => s.hidden = s.id !== "v-" + view);
  render(); window.scrollTo({top:0});
}
document.querySelector("nav.tabs").addEventListener("click", e => { const b = e.target.closest("button[data-v]"); if (b) { if (b.dataset.v === "hoje") dDay = today0(); if (b.dataset.v === "ajustes") sub = null; setView(b.dataset.v); } });
document.addEventListener("click", e => {
  const g = e.target.closest("[data-go2]"); if (g) { e.preventDefault(); const v = g.dataset.go2;
    if (v === "backup" || v === "rotina") { sub = v; setView("ajustes"); } else { if (v === "hoje") dDay = today0(); setView(v); } return; }
  const w = e.target.closest("[data-vw]"); if (w) setView(w.dataset.vw);
});
function goDay(k){ dDay = parse(k); dEdit = false; setView("hoje"); }
$("#dlist").addEventListener("click", e => {
  const ck = e.target.closest("[data-chk]"); if (ck) { toggle(dDay, ck.dataset.chk); return; }
  const inf = e.target.closest("[data-info]"); if (inf) { infoAtividade(inf.dataset.info); return; }
  const t = e.target;
  const bell = t.closest("[data-dbell]");
  if (bell) {
    const x = dayList(dDay).find(z => z.id === bell.dataset.dbell), on = !!x.notif;
    confirmar(on ? "Desativar aviso?" : "Ativar aviso?", on ? `“${x.titulo}” deixa de avisar neste dia.` : `“${x.titulo}” vai avisar às ${x.ini} neste dia.`, on ? "Desativar" : "Ativar", () => { x.notif = !on; dayChanged(); toast(on ? "Aviso desativado" : "Aviso ativado"); });
    return;
  }
  const ed = t.closest("[data-dedit]"); if (ed) { editarNoDia(ed.dataset.dedit); return; }
  const del = t.closest("[data-ddel]");
  if (del) {
    const x = dayList(dDay).find(z => z.id === del.dataset.ddel);
    confirmar("Remover deste dia?", `“${x.titulo}” (${x.ini}) sai só deste dia. A rotina continua igual.`, "Remover", () => { withUndo("Atividade removida deste dia", () => { const L = dayList(dDay); L.splice(L.findIndex(z => z.id === x.id), 1); }); dayChanged(); }, true);
    return;
  }
  if (t.id === "d-add") { editarNoDia(null); return; }
  if (t.id === "d-clear") {
    confirmar("Esvaziar o dia?", "Todas as atividades saem só deste dia. Dá para desfazer logo depois.", "Esvaziar", () => { withUndo("Dia esvaziado", () => { S.dias = S.dias || {}; S.dias[key(dDay)] = { lista: [] }; }); dayChanged(); }, true);
    return;
  }
  if (t.id === "d-reset") { delete S.dias[key(dDay)]; dayChanged(); toast("Este dia voltou à rotina padrão"); return; }
  if (t.id === "d-done") { dEdit = false; render(); toast("Dia atualizado"); }
});
$("#dlist").addEventListener("change", e => {
  const t = e.target, f = t.dataset.df; if (!f) return;
  const x = dayList(dDay).find(z => z.id === t.dataset.id); if (!x) return;
  x[f] = f === "titulo" ? (t.value.trim() || x.titulo) : t.value;
  dayChanged(f !== "titulo");
});
function dayChanged(rerender = true){ persist(); reschedule(); if (rerender) render(); }
$("#dedit").onclick = () => { dEdit = true; render(); };
$("#dprev").onclick = () => { dDay = addDays(dDay,-1); dEdit = false; render(); };
$("#dnext").onclick = () => { dDay = addDays(dDay,1); dEdit = false; render(); };
$("#dtoday").onclick = () => { dDay = today0(); dEdit = false; render(); };
$("#wprev").onclick = () => { wMon = addDays(wMon,-7); render(); };
$("#wnext").onclick = () => { wMon = addDays(wMon,7); render(); };
$("#wgrid").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (b) goDay(b.dataset.day); });
$("#mprev").onclick = () => { mRef = new Date(mRef.getFullYear(), mRef.getMonth()-1, 1); render(); };
$("#mnext").onclick = () => { mRef = new Date(mRef.getFullYear(), mRef.getMonth()+1, 1); render(); };
$("#mcal").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (b) goDay(b.dataset.day); });
$("#gedit").addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.gn !== undefined) {
    const i = +t.dataset.gn, old = S.config.metas[i].nome, nv = t.value.trim() || old;
    S.config.metas[i].nome = nv;
    for (const d of S.config.semana) for (const b of d) if (b.meta === old) b.meta = nv;
    for (const b of S.config.extras || []) if (b.meta === old) b.meta = nv;
  }
  if (t.dataset.ga !== undefined) S.config.metas[+t.dataset.ga].alvo = Math.max(1, +t.value || 1);
  if (t.dataset.gm !== undefined) { const g = S.config.metas[+t.dataset.gm]; if (t.value === "fixo") { g.fixo = true; g.alvo = g.alvo || 1; } else delete g.fixo; }
  persist(); render();
});
function escolherAtividades(i){
  const g = S.config.metas[i], todas = S.config.semana.flat(), tit = {};
  const m0 = monday(today0());
  S.config.semana.forEach((dia, wd) => dia.forEach(b => { const t = b.titulo; tit[t] = tit[t] || { n: 0, meta: new Set() }; let k = 0; for (let w = 0; w < 4; w++) if (ocorre(b, addDays(m0, 7 * w + (wd + 6) % 7))) k++; tit[t].n += k / 4; if (b.meta) tit[t].meta.add(b.meta); }));
  const nomes = Object.keys(tit).sort((a,b) => a.localeCompare(b, "pt-BR"));
  modal({ title: "Atividades da meta “" + g.nome + "”", html: `<p class="mut" style="margin:0 0 8px">Marque as atividades da rotina que contam para esta meta. Cada vez que você marcar uma delas como feita, soma 1 na meta.</p>
    <div class="gpick">${nomes.map((t,k) => { const x = tit[t], outra = [...x.meta].find(m => m !== g.nome); return `<label class="switch"><span>${esc(t)}<small class="mut"> · ${Number.isInteger(x.n) ? x.n + "x por semana" : String(Math.round(x.n * 10) / 10).replace(".", ",") + "x por semana, em média"}${outra ? " · já conta para “" + esc(outra) + "”" : ""}</small></span><input type="checkbox" data-gk="${k}"${x.meta.has(g.nome) ? " checked" : ""}></label>`; }).join("") || '<p class="mut">A rotina ainda não tem atividades.</p>'}</div>`,
    buttons: [{ t: "Cancelar", cls: "ghost" }, { t: "Salvar", fn: () => {
      const marc = new Set([...document.querySelectorAll("#m-b [data-gk]")].filter(c => c.checked).map(c => nomes[+c.dataset.gk]));
      const W = [S.config.semana, ...(S.config.modelos || []).map(m => m.semana)];
      W.forEach(sem => sem.forEach(dia => dia.forEach(b => { if (marc.has(b.titulo)) { b.meta = g.nome; delete b.livre; } else if (b.meta === g.nome) delete b.meta; })));
      persist(); render(); toast(marc.size ? `${marc.size} ${marc.size === 1 ? "atividade conta" : "atividades contam"} para “${g.nome}”` : "Nenhuma atividade ligada");
    } }] });
}
$("#gedit").addEventListener("click", e => { const ga = e.target.closest("[data-gativ]"); if (ga) { escolherAtividades(+ga.dataset.gativ); return; } const b = e.target.closest("[data-gd]"); if (!b) return; withUndo("Meta removida", () => S.config.metas.splice(+b.dataset.gd,1)); persist(); render(); });
$("#gadd").onclick = () => { S.config.metas.push({nome:"Nova meta", alvo:1}); persist(); render(); };
$("#limiar").onchange = e => { S.config.limiar = Math.min(100, Math.max(10, +e.target.value || 80)); persist(); render(); };
$("#v-ajustes").addEventListener("click", e => { const b = e.target.closest(".aitem[data-a]"); if (b) { sub = b.dataset.a; render(); window.scrollTo({ top: 0 }); } });
$("#aback").onclick = () => { sub = null; render(); window.scrollTo({ top: 0 }); };
$("#eday-sel").onchange = e => { eDay = +e.target.value; render(); };
$("#elist").addEventListener("click", e => {
  const bl = e.target.closest("[data-bell]");
  if (bl) {
    const b = ASem()[eDay][+bl.dataset.bell], on = !!b.notif;
    confirmar(on ? "Desativar aviso?" : "Ativar aviso?", on ? `“${b.titulo}” deixa de avisar às ${b.ini} neste dia da semana.` : `“${b.titulo}” vai avisar às ${b.ini} neste dia da semana.`, on ? "Desativar" : "Ativar", () => { b.notif = !on; cfgChanged(); toast(on ? "Aviso desativado" : "Aviso ativado"); });
    return;
  }
  const ed = e.target.closest("[data-edit]"); if (ed) { editarAtividade(+ed.dataset.edit); return; }
  const d = e.target.closest("[data-del]"); if (!d) return;
  const i = +d.dataset.del, b = ASem()[eDay][i];
  confirmar("Apagar atividade?", `“${b.titulo}” (${b.ini}) sai de ${alvoNome().toLowerCase()} de ${DN[eDay]}.`, "Apagar", () => { withUndo("Atividade apagada", () => ASem()[eDay].splice(i, 1)); cfgChanged(); }, true);
});
$("#eadd").onclick = () => editarAtividade(-1);
$("#ecopy").onclick = () => { const to = +$("#ecopyto").value; confirmar("Copiar dia?", `As atividades de ${DN[to]} serão substituídas pelas de ${DN[eDay]}.`, "Copiar", () => { withUndo("Copiado para " + DN[to], () => { const W = ASem(); W[to] = W[eDay].map(b => ({ ...clone(b), id: uid() })); }); cfgChanged(); }); };
$("#n-on").onchange = e => { S.config.notif.on = e.target.checked; cfgChanged(); };
$("#n-min").onchange = e => { S.config.notif.min = +e.target.value; cfgChanged(); };
$("#n-hora").onchange = e => { S.config.notif.hora = e.target.checked; cfgChanged(); };
$("#n-list").addEventListener("change", e => {
  const t = e.target.dataset.nt; if (t === undefined) return;
  S.config.semana.forEach(day => day.forEach(b => { if (b.titulo === t) b.notif = e.target.checked; }));
  (S.config.extras || []).forEach(b => { if (b.titulo === t) b.notif = e.target.checked; });
  cfgChanged();
});
$("#n-test").onclick = async () => {
  try {
    const p = await LN.requestPermissions(); if (p.display !== "granted") { toast("Permissão negada"); return; }
    await LN.schedule({ notifications: [{ id: 999, title: "Kairoz", body: "Notificações funcionando ✓", channelId: "rotina", schedule: { at: new Date(Date.now() + 5000), allowWhileIdle: true } }] });
    toast("Aviso de teste em 5 segundos");
  } catch(e) { toast("Falha no teste"); }
};
$("#n-exact").onclick = async () => { try { await LN.changeExactNotificationSetting(); } catch(e) { toast("Seu Android já usa horário exato"); } };
const doImport = async f => {
  try { const d = await readBackupFile(f); S = d; migrateRegistros(); persist(true); reschedule(); render(); toast("Backup importado"); }
  catch(e) { toast("Arquivo de backup inválido"); }
};
$("#bk-exp").onclick = () => exportBackup("share");

$("#bk-imp").onclick = () => { if (pendingImport) { pendingImport = false; $("#bk-file").click(); } else { pendingImport = true; $("#bk-imp").textContent = "Isso substitui seus dados. Toque de novo"; setTimeout(()=>{ pendingImport = false; $("#bk-imp").textContent = "Importar backup"; }, 4000); } };
let pendingImport = false;
$("#bk-file").addEventListener("change", e => { const f = e.target.files[0]; e.target.value = ""; $("#bk-imp").textContent = "Importar backup"; if (f) doImport(f); });
$("#g-nome").onchange = e => { S.config.usuario = e.target.value.trim(); persist(); render(); };
$("#g-tema").onchange = e => setTheme(e.target.value);
$("#g-frases").onchange = e => { S.config.frases = e.target.checked; persist(); render(); toast(e.target.checked ? "Frase do dia ligada" : "Frase do dia desligada"); };
let resetArm = false;
$("#g-reset").onclick = e => {
  if (!resetArm) { resetArm = true; e.target.textContent = "Toque de novo para confirmar"; setTimeout(()=>{ resetArm=false; e.target.textContent="Começar do zero"; }, 4000); return; }
  resetArm = false; e.target.textContent = "Começar do zero";
  if (LN) LN.getPending().then(p => p.notifications.length && LN.cancel({ notifications: p.notifications.map(n=>({id:n.id})) })).catch(()=>{});
  S = blank(); persist(true); $("#onb-nome").value = ""; showOnb("home");
};
function toast(t){ const el = $("#toast"); el.innerHTML = ""; el.textContent = t; el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove("on"), 2400); }
let undoSnap = null;
function withUndo(msg, fn){
  undoSnap = JSON.stringify(S); fn();
  const el = $("#toast"); el.innerHTML = ""; const sp = document.createElement("span"); sp.textContent = msg;
  const bt = document.createElement("button"); bt.className = "undo"; bt.textContent = "Desfazer";
  bt.onclick = () => { if (!undoSnap) return; S = JSON.parse(undoSnap); undoSnap = null; persist(true); reschedule(); render(); el.classList.remove("on"); };
  el.append(sp, bt); el.classList.add("on"); clearTimeout(el._t); el._t = setTimeout(() => { el.classList.remove("on"); undoSnap = null; }, 5000);
}

/* tema */
const root = document.documentElement;
let pref = null;
try { if (!localStorage.getItem("kairoz-tema-v2")) { localStorage.removeItem("kairoz-tema"); localStorage.setItem("kairoz-tema-v2", "1"); } pref = localStorage.getItem("kairoz-tema"); } catch(e) {}
const SB = isNative && window.capacitorStatusBar ? capacitorStatusBar.StatusBar : null;
const KWB = KW;
function applyTheme(){
  const dk = pref === "dark" || pref === "light" ? pref === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.classList.toggle("dk", dk);
  const bg = dk ? "#0b0b10" : "#f7f6f2";
  document.querySelector('meta[name=theme-color]')?.setAttribute("content", bg);
  if (SB) { SB.setStyle({ style: dk ? "DARK" : "LIGHT" }).catch(() => {}); SB.setBackgroundColor({ color: bg }).catch(() => {}); }
  if (KWB) KWB.barraNavegacao({ escuro: dk, cor: bg }).catch(() => {});
}
function setTheme(t){ pref = t === "auto" ? null : t; try { if (pref) localStorage.setItem("kairoz-tema", pref); else localStorage.removeItem("kairoz-tema"); } catch(e) {} applyTheme(); render(); }
applyTheme();
matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", applyTheme);
$("#theme").onclick = () => setTheme(root.classList.contains("dk") ? "light" : "dark");
new ResizeObserver(() => { if (view === "registros" && S && S.config) drawRgCharts(); }).observe(document.body);
setInterval(() => { if ((view === "hoje" || view === "inicio") && !document.hidden && S && S.config) render(); }, 60000);
document.addEventListener("visibilitychange", () => { if (document.hidden) { saiuEm = Date.now(); return; } if (saiuEm && Date.now() - saiuEm > 5 * 60000) updAvisado = false; if (S && S.config) { aplicarPendentes(); render(); setTimeout(abertura, 400); syncWidget(); if (Date.now() - lastSched > 6 * 3600000) reschedule(); } });

/* versão */
(async () => {
  let v = "web";
  try { if (isNative && window.capacitorApp) { const i = await capacitorApp.App.getInfo(); v = i.version + " (build " + i.build + ")"; } } catch(e) {}
  const diag = `${isNative ? "Android" : "navegador"} · avisos ${LN ? "ok" : "—"} · arquivos ${FS ? "ok" : "—"} · compartilhar ${SH ? "ok" : "—"}`;
  $("#g-ver").textContent = "Kairoz · versão " + v; $("#g-diag").textContent = diag;
})();
/* no navegador: funciona sem internet e pode ser instalado no computador */
if (!isNative && "serviceWorker" in navigator && location.protocol === "https:") { navigator.serviceWorker.register("sw.js").catch(() => {}); }
let instalarEv = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); instalarEv = e; if (view === "ajustes") render(); });
addEventListener("appinstalled", () => { instalarEv = null; toast("Kairoz instalado no computador ✓"); });
/* início */
window.kzS = () => S;
(async () => {
  await load();
  setTimeout(() => $("#loading").remove(), 600);
  if (!S || !S.config) { S = S && S.months ? S : blank(); showOnb("home"); return; }
  S.meta = S.meta || {}; S.dias = S.dias || {}; S.logs = S.logs || {}; S.config.notif = S.config.notif || { on: true, min: 10 }; migNotif(); migExtras(); migrateRegistros(); persist(true);
  render(); aplicarPendentes(); initNotif(); casalInit(); setTimeout(abertura, 700);
})();

/* ---------- casal: conta, convite, dia compartilhado e tarefas ---------- */
const FB_CFG = { apiKey: "AIzaSyDhNLq4LpGI1GNSmHOYV8eRwEana5sQe3s", authDomain: "kairoz-3d188.firebaseapp.com", projectId: "kairoz-3d188", storageBucket: "kairoz-3d188.firebasestorage.app", messagingSenderId: "770750167373", appId: "1:770750167373:web:2d06e572a7f512d7849f04" };
const PUSH_URL = "https://kairoz-push.iagoandrade10.workers.dev"; // endereço do servidor de avisos (Cloudflare Worker); vazio = sem push
const PN = isNative && window.capacitorPushNotifications ? capacitorPushNotifications.PushNotifications : null;
const C = { ok: false, user: null, casal: null, par: null, parNome: "", dia: null, conv: null, erro: "", dRef: 0, unsub: [], pubLast: "", fcm: null, pushOk: false, enviando: false };
let fa = null, fdb = null;
function fbInit(){
  if (C.ok || !window.firebase) return C.ok;
  try {
    firebase.initializeApp(FB_CFG);
    fa = firebase.auth(); fdb = firebase.firestore();
    try { fdb.settings({ experimentalAutoDetectLongPolling: true, merge: true }); } catch(e) {}
    C.ok = true;
    fa.onAuthStateChanged(u => { C.user = u; stopAll(); if (uBase) { uBase(); uBase = null; } if (u) { startUser(); syIniciar(); } else { C.casal = null; C.par = null; C.dia = null; syParar(); } if (S && S.config) render(); });
  } catch(e) { C.erro = "Não foi possível iniciar a conexão."; }
  return C.ok;
}
const CS = () => { S.casal = S.casal || {}; return S.casal; };
const ST = () => firebase.firestore.FieldValue.serverTimestamp();
function stopAll(){ C.unsub.forEach(f => { try { f(); } catch(e) {} }); C.unsub = []; }
function listen(ref, fn){ C.unsub.push(ref.onSnapshot(fn, () => {})); }
function meuNome(){ return (S.config && S.config.usuario) || (C.user && C.user.email.split("@")[0]) || "Parceiro(a)"; }

let uBase = null;
function startUser(){
  const me = C.user.uid;
  CS().usado = true; persist();
  fdb.doc("users/" + me).set({ nome: meuNome(), email: C.user.email, at: ST() }, { merge: true }).catch(() => {});
  saveFcm();
  if (uBase) uBase();
  uBase = fdb.doc("users/" + me).onSnapshot(snap => {
    const cid = snap.exists ? (snap.data().casal || null) : null;
    if (cid === C.casal && C.unsub.length) return;
    C.casal = cid; C.par = null; C.dia = null; C.pubLast = "";
    stopAll();
    if (cid) startCasal(cid); else if (CS().conv) waitConvite(CS().conv);
    render();
  }, () => {});
}
function startCasal(cid){
  const me = C.user.uid;
  listen(fdb.doc("casais/" + cid), snap => {
    if (!snap.exists) { // parceria desfeita
      C.par = null; C.dia = null;
      fdb.doc("users/" + me).set({ casal: null }, { merge: true }).catch(() => {});
      return;
    }
    const d = snap.data(), par = (d.membros || []).find(x => x !== me) || null;
    C.parNome = (d.nomes && d.nomes[par]) || "Parceiro(a)";
    if (par && par !== C.par) {
      C.par = par;
      listen(fdb.doc("dia/" + par), s => { C.dia = s.exists ? s.data() : null; if (view === "casal" || view === "inicio") render(); });
    }
    if (d.nomes && d.nomes[me] !== meuNome()) fdb.doc("casais/" + cid).update({ ["nomes." + me]: meuNome() }).catch(() => {});
    casalPub(true); render();
  });
  listen(fdb.collection("pedidos/" + me + "/itens"), snap => {
    let n = 0, ult = null;
    snap.forEach(doc => {
      const p = doc.data(), id = "p" + doc.id;
      if (p.data && p.titulo && p.ini) {
        const lst = dayList(parse(p.data));
        if (!lst.some(b => b.id === id)) { lst.push({ id, ini: p.ini, fim: p.fim && p.fim >= p.ini ? p.fim : p.ini, titulo: String(p.titulo).slice(0, 80), cat: "pessoal", pontual: true, notif: true, autor: p.autor || C.parNome }); n++; ult = p; }
      }
      doc.ref.delete().catch(() => {});
    });
    if (n) {
      persist(); reschedule(); render();
      toast(n === 1 ? `${ult.autor || C.parNome} adicionou: ${ult.titulo}` : `${n} tarefas novas de ${C.parNome}`);
    }
  });
}
/* publica o meu dia (hoje-1 a hoje+7) para a outra pessoa */
let pubT = null;
function casalPub(now){
  if (!C.ok || !C.user || !C.casal || !S || !S.config) return;
  clearTimeout(pubT);
  pubT = setTimeout(() => {
    const on = !!CS().compartilhar;
    const dias = {};
    if (on) for (let i = -1; i <= 7; i++) {
      const d = addDays(today0(), i), done = doneSet(d);
      dias[key(d)] = itemsFor(d).map(b => ({ i: b.ini, f: b.fim, t: b.titulo, d: done.has(b.id) ? 1 : 0, c: counts(b) ? 1 : 0, a: b.autor || "" }));
    }
    const body = { casal: C.casal, ativo: on, nome: meuNome(), dias, seq: on ? streak() : 0 };
    const txt = JSON.stringify(body);
    if (txt === C.pubLast) return;
    C.pubLast = txt;
    fdb.doc("dia/" + C.user.uid).set({ ...body, at: ST() }).catch(() => { C.pubLast = ""; });
  }, now ? 50 : 2000);
}
/* convite */
const ALF = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
async function criarConvite(){
  let code = ""; const r = crypto.getRandomValues(new Uint8Array(6)); r.forEach(x => code += ALF[x % ALF.length]);
  await fdb.doc("convites/" + code).set({ dono: C.user.uid, nome: meuNome(), criado: ST() });
  CS().conv = code; CS().compartilhar = true; persist();
  waitConvite(code); render();
}
function waitConvite(code){
  listen(fdb.doc("casais/" + code), async snap => {
    if (!snap.exists || !(snap.data().membros || []).includes(C.user.uid)) return;
    delete CS().conv; persist();
    await fdb.doc("users/" + C.user.uid).set({ casal: code }, { merge: true });
    fdb.doc("convites/" + code).delete().catch(() => {});
  });
}
async function entrarComCodigo(code){
  code = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (code.length !== 6) throw new Error("O código tem 6 letras e números.");
  const cv = await fdb.doc("convites/" + code).get();
  if (!cv.exists) throw new Error("Código não encontrado. Confira com quem enviou.");
  const dono = cv.data().dono;
  if (dono === C.user.uid) throw new Error("Esse é o seu próprio convite. Envie para a outra pessoa.");
  await fdb.doc("casais/" + code).set({ membros: [dono, C.user.uid], nomes: { [dono]: cv.data().nome || "Parceiro(a)", [C.user.uid]: meuNome() }, criado: ST() });
  CS().compartilhar = false; persist();
  await fdb.doc("users/" + C.user.uid).set({ casal: code }, { merge: true });
  avisar(dono, "Kairoz · compartilhado", `${meuNome()} se conectou ao seu Kairoz e já pode ver o seu dia.`, "par");
}
async function desfazerParceria(){
  const cid = C.casal; if (!cid) return;
  await fdb.doc("dia/" + C.user.uid).set({ casal: null, ativo: false, dias: {}, at: ST() }).catch(() => {});
  await fdb.doc("casais/" + cid).delete().catch(() => {});
  await fdb.doc("users/" + C.user.uid).set({ casal: null }, { merge: true });
  C.pubLast = "";
}
/* push */
async function avisar(to, titulo, corpo, tipo){
  if (!PUSH_URL || !C.user) return false;
  try {
    const tk = await C.user.getIdToken();
    const r = await fetch(PUSH_URL + "/notify", { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + tk }, body: JSON.stringify({ to, titulo, corpo, tipo }) });
    return r.ok;
  } catch(e) { return false; }
}
function saveFcm(){ if (C.fcm && C.user && C.ok) fdb.doc("users/" + C.user.uid).set({ fcm: C.fcm }, { merge: true }).catch(() => {}); }
let pushInit = false;
async function initPush(){
  if (!PN || pushInit) return; pushInit = true;
  try {
    await PN.addListener("registration", t => { C.fcm = t.value; C.pushOk = true; saveFcm(); });
    await PN.addListener("registrationError", () => { C.pushOk = false; });
    await PN.addListener("pushNotificationReceived", n => { if (n && n.title) toast((n.body || n.title)); });
    await PN.addListener("pushNotificationActionPerformed", a => { const t = a && a.notification && a.notification.data && a.notification.data.tipo; dDay = today0(); setView(t === "tarefa" ? "hoje" : "casal"); });
    try { await PN.createChannel({ id: "casal", name: "Compartilhado", description: "Tarefas e avisos de quem compartilha a rotina com você", importance: 4, visibility: 1 }); } catch(e) {}
    let p = await PN.checkPermissions();
    if (p.receive !== "granted") p = await PN.requestPermissions();
    if (p.receive === "granted") await PN.register();
  } catch(e) {}
}
/* tela */
const authErr = e => ({ "auth/invalid-email": "E-mail inválido.", "auth/missing-password": "Digite a senha.", "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.", "auth/email-already-in-use": "Esse e-mail já tem conta. Use Entrar.", "auth/invalid-credential": "E-mail ou senha incorretos.", "auth/wrong-password": "E-mail ou senha incorretos.", "auth/user-not-found": "Não existe conta com esse e-mail.", "auth/too-many-requests": "Muitas tentativas. Espere alguns minutos.", "auth/network-request-failed": "Sem internet. Tente de novo." })[e && e.code] || (e && e.message) || "Algo deu errado.";
function cMsg(t, err){ const el = $("#c-msg"); if (el) { el.textContent = t || ""; el.style.color = err ? "#e5484d" : ""; } }
function renderCasal(){
  const ok = fbInit();
  const show = id => ["c-off","c-login","c-par","c-main"].forEach(k => $("#" + k).hidden = k !== id);
  if (!ok) { show("c-off"); return; }
  if (!C.user) { show("c-login"); return; }
  $("#c-conta").textContent = C.user.email;
  if (!C.casal) {
    show("c-par");
    const cv = CS().conv;
    $("#c-code").hidden = !cv; $("#c-gerar").hidden = !!cv;
    if (cv) $("#c-code-v").textContent = cv;
    return;
  }
  show("c-main");
  const nm = C.parNome;
  document.querySelectorAll(".c-nome").forEach(x => x.textContent = nm);
  const meuOn = !!CS().compartilhar;
  $("#c-share").checked = meuOn;
  $("#c-share-lbl").textContent = meuOn ? `${nm} vê o seu dia` : `Mostrar o meu dia para ${nm} também`;
  $("#c-push").textContent = !PN ? "" : !PUSH_URL ? "Os avisos instantâneos ainda estão sendo ligados. Por enquanto as tarefas chegam quando o app abre." : C.pushOk ? "Avisos instantâneos ligados neste celular." : "Permita as notificações do Kairoz para receber tarefas na hora.";
  const d = addDays(today0(), C.dRef), k = key(d);
  $("#c-dtitle").textContent = C.dRef === 0 ? "Hoje" : C.dRef === 1 ? "Amanhã" : C.dRef === -1 ? "Ontem" : DN[d.getDay()];
  $("#c-dsub").textContent = DN[d.getDay()] + ", " + d.getDate() + " de " + MN[d.getMonth()];
  $("#c-prev").disabled = C.dRef <= -1; $("#c-next").disabled = C.dRef >= 7;
  const D = C.dia;
  if (!D || !D.ativo) {
    $("#c-dia").innerHTML = `<p class="mut">${esc(nm)} ainda não compartilha o próprio dia. Quando ligar “mostrar o meu dia”, ele aparece aqui.</p>`;
    $("#c-resumo").textContent = "";
  } else {
    const L = (D.dias && D.dias[k]) || null;
    const hm = pad(new Date().getHours()) + ":" + pad(new Date().getMinutes());
    if (!L) $("#c-dia").innerHTML = `<p class="mut">Sem dados para este dia ainda.</p>`;
    else if (!L.length) $("#c-dia").innerHTML = `<p class="mut">Nada programado.</p>`;
    else $("#c-dia").innerHTML = L.map((b, i) => {
      const agora = C.dRef === 0 && b.i <= hm && hm < (b.f > b.i ? b.f : b.i);
      return `<div class="item ro${i % 2 ? " b" : ""}${b.d ? " done" : ""}${agora ? " now" : ""}"><span class="t">${esc(b.i)}${b.f && b.f !== b.i ? `<small>até ${esc(b.f)}</small>` : ""}</span><span class="n">${esc(b.t)}${b.a ? `<em>por ${esc(b.a)}</em>` : ""}</span><span class="chk"></span></div>`;
    }).join("");
    const cnt = (L || []).filter(b => b.c), fe = cnt.filter(b => b.d).length;
    $("#c-resumo").textContent = cnt.length ? `${fe}/${cnt.length} atividades concluídas` + (D.seq ? ` · ${D.seq} ${D.seq === 1 ? "dia seguido" : "dias seguidos"}` : "") : "";
  }
  const fd = $("#c-t-data");
  if (!fd.value) { fd.value = key(today0()); }
}
/* resumo na página inicial */
function casalHome(){
  const el = $("#i-casal"); if (!el) return;
  const D = C.dia;
  if (!C.casal || !D || !D.ativo) { el.hidden = true; return; }
  const L = (D.dias && D.dias[key(today0())]) || [], cnt = L.filter(b => b.c), fe = cnt.filter(b => b.d).length;
  const hm = pad(new Date().getHours()) + ":" + pad(new Date().getMinutes());
  const cur = L.find(b => b.i <= hm && hm < (b.f > b.i ? b.f : b.i)), nx = L.find(b => b.i > hm);
  el.hidden = false;
  el.innerHTML = `<h3>${esc(C.parNome)} hoje</h3><div class="nx"><span>Concluídas</span><b>${fe}/${cnt.length}</b></div>` +
    (cur ? `<div class="nx"><span>Agora: ${esc(cur.t)}</span><b>até ${esc(cur.f)}</b></div>` : "") +
    (nx ? `<div class="nx"><span>Depois: ${esc(nx.t)}</span><b>${esc(nx.i)}</b></div>` : "");
}
/* eventos */
$("#c-in").onclick = async () => {
  cMsg("Entrando…");
  try { await fa.signInWithEmailAndPassword($("#c-email").value.trim(), $("#c-senha").value); cMsg(""); initPush(); }
  catch(e) { cMsg(authErr(e), true); }
};
$("#c-new").onclick = async () => {
  cMsg("Criando conta…");
  try { await fa.createUserWithEmailAndPassword($("#c-email").value.trim(), $("#c-senha").value); cMsg(""); initPush(); toast("Conta criada"); }
  catch(e) { cMsg(authErr(e), true); }
};
$("#c-reset").onclick = async () => {
  const em = $("#c-email").value.trim(); if (!em) { cMsg("Digite seu e-mail acima e toque de novo.", true); return; }
  try { fa.languageCode = "pt"; await fa.sendPasswordResetEmail(em); cMsg("Enviamos um e-mail para criar uma senha nova."); }
  catch(e) { cMsg(authErr(e), true); }
};
$("#c-gerar").onclick = async () => { try { await criarConvite(); } catch(e) { toast("Não foi possível criar o convite"); } };
$("#c-code-share").onclick = async () => {
  const cv = CS().conv; if (!cv) return;
  const txt = `Instale o Kairoz (https://github.com/iago197/kairoz/releases/latest/download/Kairoz.apk), crie sua conta na aba Compartilhado e digite o código ${cv}.`;
  try { if (SH) await SH.share({ title: "Convite do Kairoz", text: txt }); else { await navigator.clipboard.writeText(txt); toast("Convite copiado"); } } catch(e) {}
};
$("#c-cancel").onclick = () => { const cv = CS().conv; if (cv) fdb.doc("convites/" + cv).delete().catch(() => {}); delete CS().conv; persist(); stopAll(); render(); };
$("#c-join").onclick = async () => {
  const b = $("#c-join"); b.disabled = true;
  try { await entrarComCodigo($("#c-codein").value); toast("Pronto! Vocês estão conectados"); }
  catch(e) { toast(e.message && !e.code ? e.message : "Não deu certo. Confira o código e a internet."); }
  b.disabled = false;
};
$("#c-prev").onclick = () => { C.dRef = Math.max(-1, C.dRef - 1); render(); };
$("#c-next").onclick = () => { C.dRef = Math.min(7, C.dRef + 1); render(); };
$("#c-share").onchange = e => { CS().compartilhar = e.target.checked; persist(); casalPub(true); render(); toast(e.target.checked ? "Seu dia agora aparece para " + C.parNome : "Seu dia deixou de ser compartilhado"); };
$("#c-enviar").onclick = async () => {
  if (C.enviando) return;
  const data = $("#c-t-data").value, ini = $("#c-t-ini").value, fim = $("#c-t-fim").value, titulo = $("#c-t-tit").value.trim();
  if (!data || !ini || !titulo) { toast("Preencha dia, horário e a tarefa"); return; }
  if (fim && fim < ini) { toast("O fim precisa ser depois do início"); return; }
  C.enviando = true;
  try {
    await fdb.collection("pedidos/" + C.par + "/itens").add({ casal: C.casal, data, ini, fim: fim || ini, titulo: titulo.slice(0, 80), autor: meuNome(), autorUid: C.user.uid, criado: ST() });
    const dd = parse(data), quando = (key(dd) === key(today0()) ? "hoje" : key(dd) === key(addDays(today0(), 1)) ? "amanhã" : DS[dd.getDay()] + " " + dd.getDate() + "/" + (dd.getMonth() + 1)) + " às " + ini;
    avisar(C.par, `${meuNome()} adicionou uma tarefa`, `${titulo} · ${quando}`, "tarefa");
    $("#c-t-tit").value = ""; toast("Tarefa enviada para " + C.parNome);
  } catch(e) { toast("Não foi possível enviar. Confira a internet."); }
  C.enviando = false;
};
$("#c-out").onclick = async () => { stopAll(); await fa.signOut(); delete CS().usado; persist(); toast("Você saiu da conta"); };
$("#c-undo").onclick = async e => {
  const t = e.target;
  if (!t._arm) { t._arm = true; t.textContent = "Desconecta vocês dois. Tocar de novo"; setTimeout(() => { t._arm = false; t.textContent = "Desconectar"; }, 4000); return; }
  t._arm = false; t.textContent = "Desconectar";
  await desfazerParceria(); toast("Vocês foram desconectados");
};
function casalInit(){
  if (!window.firebase) return;
  const usado = S.casal && S.casal.usado;
  if (usado || SY.on) { fbInit(); if (usado) initPush(); }
}

/* ---------- tour guiado ---------- */
const TOURS = {
  inicio: { nome: "Início", passos: [
    { v: "inicio", t: "Bem-vindo ao Kairoz", x: "Em 1 minuto eu mostro onde fica cada coisa. Você pode sair do tour quando quiser." },
    { v: "inicio", sel: "#i-dia", t: "Seu dia em um quadro", x: "O anel mostra quanto da rotina de hoje você já cumpriu. Ao lado fica a 🔥 sequência: os dias seguidos em que você bateu a meta do dia. Pode falhar até 2 dias seguidos sem perder; no 3º ela zera. Toque no quadro para abrir a rotina de hoje." },
    { v: "inicio", sel: ".shortcuts", t: "Atalhos", x: "Caminhos rápidos para o que você mais usa: rotina de hoje, semana, compartilhado, registros, metas e editar a rotina." },
    { v: "inicio", sel: "nav.tabs", t: "Menu", x: "Aqui embaixo ficam todas as páginas: Início, Hoje, Semana, Metas, Registros, Compartilhado e Configurações. O nome aparece na página aberta." },
    { v: "inicio", soApp: true, t: "Dica: widget", x: "Coloque o Kairoz na tela inicial do celular: segure o dedo num espaço vazio → Widgets → Kairoz (claro ou escuro). Ele mostra o progresso do dia e a sequência sem abrir o app." }
  ] },
  hoje: { nome: "Hoje", passos: [
    { v: "hoje", pre: () => { dDay = today0(); dEdit = false; }, sel: "#dlist .item", t: "Suas atividades", x: "Toque no nome para ver os detalhes e editar. Para marcar como feita, toque no círculo da direita." },
    { v: "hoje", sel: "#dedit", t: "Editar só este dia", x: "Viagem ou imprevisto? Mude só este dia sem mexer na rotina das outras semanas: adicione, remova ou ajuste horários." },
    { v: "hoje", sel: "#v-hoje .daynav", t: "Outros dias", x: "Use as setas para ver os dias anteriores e os próximos. Dá para marcar um dia que passou, mas marcação atrasada não conta para a sequência." },
    { v: "hoje", sel: "#dring", t: "Progresso do dia", x: "A porcentagem de hoje. Ao chegar na meta do dia, o dia conta para a sequência." }
  ] },
  semana: { nome: "Semana", passos: [
    { v: "semana", sel: "#wgrid", t: "Sua semana", x: "Todos os dias lado a lado, com o que já foi feito. Toque num dia para abri-lo." },
    { v: "semana", sel: "#v-semana .sub", t: "Mês e revisão", x: "Em Mês você vê o calendário colorido pelo resultado de cada dia. Em Revisão, uns 3 minutos no fim de semana para ver o que funcionou e ajustar a rotina." }
  ] },
  metas: { nome: "Metas", passos: [
    { v: "metas", sel: "#ggoalsW", t: "Metas da semana", x: "Quanto você quer dedicar a cada coisa na semana. As atividades da rotina ligadas a uma meta somam aqui sozinhas." },
    { v: "metas", sel: "#gedit", t: "Editar metas", x: "Crie, renomeie ou ajuste as metas: em vezes por semana ou em horas." },
    { v: "metas", sel: "#limiar", t: "Meta do dia", x: "A porcentagem mínima da rotina para o dia contar na sequência." }
  ] },
  registros: { nome: "Registros", passos: [
    { v: "registros", sel: '[data-tpl="-1"]', t: "Registros", x: "Acompanhe números que importam para você: peso, trades, páginas lidas. Crie um registro com os campos que quiser e a frequência (diária, semanal ou mensal)." },
    { v: "registros", sel: "#rg-list", t: "Seus registros", x: "Cada registro guarda o histórico com data e hora. Toque nele para lançar um valor novo." }
  ] },
  casal: { nome: "Compartilhado", passos: [
    { v: "casal", sel: "#v-casal h2", t: "Compartilhado", x: "Compartilhe sua rotina com alguém: par, amigo, quem mora com você ou seus pais. Cada um cria uma conta; um gera o convite e o outro digita o código." },
    { v: "casal", t: "O que a outra pessoa vê", x: "Ela acompanha o seu dia em tempo real e pode te mandar tarefas, que chegam com aviso. Se ela quiser, também mostra o dia dela para você." }
  ] },
  ajustes: { nome: "Configurações", passos: [
    { v: "ajustes", pre: () => { sub = null; }, sel: '.aitem[data-a="rotina"]', t: "Rotina", x: "Escolha o dia da semana e ajuste as atividades: o sino liga o aviso, o lápis edita e a lixeira apaga." },
    { v: "ajustes", pre: () => { sub = null; }, sel: '.aitem[data-a="notif"]', t: "Notificações", x: "Escolha avisar antes, na hora de começar ou os dois. Aqui também fica o guia para os avisos chegarem certinho no seu celular." },
    { v: "ajustes", pre: () => { sub = null; }, sel: '.aitem[data-a="backup"]', t: "Backup", x: "Salve uma cópia dos seus dados pelo menos uma vez por semana. Assim você troca de celular sem perder nada." },
    { v: "ajustes", pre: () => { sub = null; }, sel: '.aitem[data-a="tutorial"]', t: "Tutorial", x: "Quer ver este tour de novo? Ele fica aqui: completo ou só de uma página." }
  ] }
};
const TOUR_ORDEM = ["inicio", "hoje", "semana", "metas", "registros", "casal", "ajustes"];
let TR = null;
function tourIniciar(qual, aoFim){
  let passos = qual === "completo"
    ? [].concat(...TOUR_ORDEM.map(k => TOURS[k].passos), [{ v: "inicio", t: "Pronto!", x: "Agora é com você. Se precisar, o tutorial fica em Configurações → Tutorial." }])
    : TOURS[qual].passos;
  passos = passos.filter(p => isNative || !p.soApp);
  if (!$("#modal").hidden && mClose) mClose();
  TR = { passos, i: 0, qual, aoFim };
  let ov = $("#tour");
  if (!ov) {
    ov = document.createElement("div"); ov.id = "tour";
    ov.innerHTML = `<div class="tour-hole" id="tour-hole"></div><div class="tour-card" role="dialog" aria-modal="true" aria-labelledby="tour-t"><div class="tour-n" id="tour-n"></div><h3 id="tour-t"></h3><p id="tour-x"></p><div class="tour-b"><button class="btn ghost" id="tour-sair">Sair</button><span style="flex:1"></span><button class="btn ghost" id="tour-ant">Voltar</button><button class="btn" id="tour-prox">Próximo</button></div></div>`;
    document.body.append(ov);
    $("#tour-sair").onclick = () => tourFim(false);
    $("#tour-ant").onclick = () => { if (TR && TR.i > 0) { TR.i--; tourMostrar(); } };
    $("#tour-prox").onclick = () => { if (!TR) return; if (TR.i < TR.passos.length - 1) { TR.i++; tourMostrar(); } else tourFim(true); };
    addEventListener("resize", () => { if (TR) tourPosicionar(); });
  }
  ov.hidden = false;
  tourMostrar();
}
function tourAlvo(p){
  if (!p.sel) return null;
  const el = [...document.querySelectorAll(p.sel)].find(e => e.offsetParent !== null || getComputedStyle(e).position === "fixed");
  return el || null;
}
function tourMostrar(){
  const p = TR.passos[TR.i];
  if (p.pre) p.pre();
  if (view !== p.v) setView(p.v); else render();
  $("#tour-n").textContent = `${TR.i + 1} de ${TR.passos.length}`;
  $("#tour-t").textContent = p.t; $("#tour-x").textContent = p.x;
  $("#tour-ant").hidden = TR.i === 0;
  $("#tour-prox").textContent = TR.i === TR.passos.length - 1 ? "Concluir" : "Próximo";
  const el = tourAlvo(p);
  if (el && getComputedStyle(el).position !== "fixed") el.scrollIntoView({ block: "center" });
  else if (!el) window.scrollTo({ top: 0 });
  requestAnimationFrame(() => tourPosicionar());
  setTimeout(() => $("#tour-prox").focus(), 30);
}
function tourPosicionar(){
  const p = TR.passos[TR.i], el = tourAlvo(p), hole = $("#tour-hole"), card = document.querySelector("#tour .tour-card");
  const W = innerWidth, H = innerHeight, m = 8;
  if (!el) {
    hole.style.cssText = `left:${W/2}px;top:${H/2}px;width:0;height:0`;
    card.style.left = Math.max(12, (W - Math.min(420, W - 24)) / 2) + "px";
    card.style.top = Math.max(12, H / 2 - card.offsetHeight / 2) + "px";
    return;
  }
  const r = el.getBoundingClientRect();
  const x = Math.max(4, r.left - m), y = Math.max(4, r.top - m), w = Math.min(W - 8, r.width + m * 2), h = Math.min(H - 8, r.height + m * 2);
  hole.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const cw = Math.min(420, W - 24), ch = card.offsetHeight;
  card.style.left = Math.min(Math.max(12, r.left + r.width / 2 - cw / 2), W - cw - 12) + "px";
  const abaixo = y + h + 12, acima = y - ch - 12;
  card.style.top = (abaixo + ch < H - 8 ? abaixo : acima > 8 ? acima : Math.max(8, H - ch - 12)) + "px";
}
function tourFim(concluiu){
  const t = TR; TR = null;
  $("#tour").hidden = true;
  if (t && t.qual === "completo") { setView("inicio"); window.scrollTo({ top: 0 }); }
  if (concluiu) toast("Tour concluído. Ele fica em Configurações → Tutorial");
  if (t && t.aoFim) t.aoFim(concluiu);
}
function ofertaTour(seguir){
  modal({ title: "Quer conhecer o app?", html: `<div class="qic" aria-hidden="true">🧭</div><p class="mut" style="margin:0">Um tour rápido, de 1 minuto, mostra onde fica cada coisa e como usar. Se preferir, ele fica em Configurações → Tutorial para ver depois.</p>`,
    dismiss: false,
    buttons: [{ t: "Agora não", cls: "ghost", fn: () => { S.meta.tour = "pulado"; persist(); setTimeout(seguir, 300); } },
              { t: "Fazer o tour", fn: () => { S.meta.tour = "visto"; persist(); setTimeout(() => tourIniciar("completo", () => setTimeout(seguir, 400)), 50); } }] });
}
$("#tut-list").innerHTML = TOUR_ORDEM.map(k => `<button class="btn ghost" data-tour="${k}">${esc(TOURS[k].nome)}</button>`).join("");
$("#a-tutorial").addEventListener("click", e => { const b = e.target.closest("[data-tour]"); if (b) tourIniciar(b.dataset.tour); });


/* ---------- sincronização pela conta (celular ⇄ computador) ---------- */
const SYK = "kairoz-sync";
const SY = (() => { let o = null; try { o = JSON.parse(localStorage.getItem(SYK) || "null"); } catch(e) {} return o || { on: false, h: {}, at: {}, loc: {} }; })();
SY.h = SY.h || {}; SY.at = SY.at || {}; SY.loc = SY.loc || {};
const DEV = (() => { let d = null; try { d = localStorage.getItem("kairoz-dev"); if (!d) { d = uid() + uid(); localStorage.setItem("kairoz-dev", d); } } catch(e) { d = uid(); } return d; })();
let syUnsub = null, syT = null, syFlight = {}, syStatus = "", syUlt = 0;
const syGuardar = () => { try { localStorage.setItem(SYK, JSON.stringify(SY)); } catch(e) {} };
function hashStr(t){ let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + "." + t.length; }
/* o estado dividido em partes: configurações, registros, revisões e um pedaço por mês */
function syPartes(){
  const P = {};
  if (!S || !S.config) return P;
  P.config = S.config;
  P.logs = S.logs || {};
  P.revisoes = S.revisoes || {};
  const meses = new Set([...Object.keys(S.months || {}), ...Object.keys(S.dias || {}).map(k => k.slice(0, 7))]);
  for (const mk of meses) {
    const d = {}; for (const k of Object.keys(S.dias || {})) if (k.startsWith(mk)) d[k] = S.dias[k];
    P["m-" + mk] = { m: (S.months || {})[mk] || null, d };
  }
  return P;
}
function syAplicar(parte, val){
  if (parte === "config") S.config = val;
  else if (parte === "logs") S.logs = val;
  else if (parte === "revisoes") S.revisoes = val;
  else if (parte.startsWith("m-")) {
    const mk = parte.slice(2);
    S.months = S.months || {}; S.dias = S.dias || {};
    if (val.m) S.months[mk] = val.m; else delete S.months[mk];
    for (const k of Object.keys(S.dias)) if (k.startsWith(mk)) delete S.dias[k];
    Object.assign(S.dias, val.d || {});
  }
}
const syRef = p => fdb.collection("users").doc(C.user.uid).collection("dados").doc(p);
function syAgendar(){
  if (!SY.on || !C.ok || !C.user || !S || !S.config) return;
  clearTimeout(syT);
  syT = setTimeout(syEnviar, 1200);
}
function syEnviar(){
  if (!SY.on || !C.user) return;
  const P = syPartes(), agora = Date.now();
  for (const [p, v] of Object.entries(P)) {
    const j = JSON.stringify(v), h = hashStr(j);
    if (h === SY.h[p] || syFlight[p] === h) continue;
    if (!SY.loc[p] || SY.loc[p] < (SY.at[p] || 0)) SY.loc[p] = agora;
    const at = SY.loc[p];
    syFlight[p] = h;
    syRef(p).set({ j, at, dev: DEV, v: 1 }).then(() => {
      SY.h[p] = h; SY.at[p] = at; delete SY.loc[p]; syGuardar();
      syUlt = Date.now(); syStatus = ""; if (view === "ajustes") render();
    }).catch(e => { syStatus = "Não foi possível salvar na conta (" + (e && e.code || "sem internet") + "). Tento de novo."; setTimeout(syAgendar, 15000); })
      .finally(() => { if (syFlight[p] === h) delete syFlight[p]; });
  }
  syGuardar();
}
function syOuvir(){
  if (syUnsub) syUnsub();
  syUnsub = fdb.collection("users").doc(C.user.uid).collection("dados").onSnapshot(snap => {
    let mudou = false, rotina = false;
    snap.docChanges().forEach(ch => {
      if (ch.type === "removed" || ch.doc.metadata.hasPendingWrites) return;
      const p = ch.doc.id, d = ch.doc.data();
      if (!d || typeof d.j !== "string") return;
      if (d.dev === DEV) { SY.at[p] = Math.max(SY.at[p] || 0, d.at || 0); return; }
      if ((d.at || 0) <= (SY.at[p] || 0)) return;
      const localMudado = S && S.config && hashStr(JSON.stringify(syPartes()[p] || null)) !== SY.h[p] && SY.loc[p];
      if (localMudado && SY.loc[p] > d.at) return; // a mudança deste aparelho é mais nova e vai subir
      try { syAplicar(p, JSON.parse(d.j)); } catch(e) { return; }
      SY.h[p] = hashStr(d.j); SY.at[p] = d.at; delete SY.loc[p];
      mudou = true; if (p === "config" || p.startsWith("m-")) rotina = true;
    });
    syUlt = Date.now(); syStatus = "";
    if (mudou) { syGuardar(); persist(true, true); if (rotina) reschedule(); render(); }
  }, e => { syStatus = "Sem acesso aos dados da conta (" + (e && e.code || "erro") + ")."; if (view === "ajustes") render(); });
}
function syIniciar(){ if (SY.on && C.ok && C.user) { syOuvir(); syAgendar(); } }
function syParar(){ if (syUnsub) { syUnsub(); syUnsub = null; } }
/* liga a sincronização; decide o que fazer se já houver dados na conta */
async function syLigar(){
  if (!fbInit() || !C.user) { toast("Entre na sua conta primeiro"); setView("casal"); return; }
  let snap;
  try { snap = await fdb.collection("users").doc(C.user.uid).collection("dados").get(); }
  catch(e) { toast("Não consegui ler a conta. Confira a internet e as regras do Firestore."); return; }
  const docs = {}; let maisNovo = 0;
  snap.forEach(d => { const x = d.data(); if (x && typeof x.j === "string") { docs[d.id] = x; maisNovo = Math.max(maisNovo, x.at || 0); } });
  const temNuvem = !!docs.config, temLocal = !!(S && S.config);
  try { if (temLocal) localStorage.setItem("kairoz-presync", JSON.stringify({ em: Date.now(), S })); } catch(e) {}
  const usarNuvem = () => {
    S = S && S.config ? S : blank();
    S.months = {}; S.dias = {};
    for (const [p, x] of Object.entries(docs)) { try { syAplicar(p, JSON.parse(x.j)); SY.h[p] = hashStr(x.j); SY.at[p] = x.at || 0; } catch(e) {} }
    S.meta = S.meta || {}; S.logs = S.logs || {}; migNotif(); migExtras(); migrateRegistros();
    SY.on = true; SY.loc = {}; syGuardar(); persist(true); $("#onb").hidden = true;
    syIniciar(); reschedule(); setView("inicio"); toast("Dados da conta carregados. Sincronização ligada ✓");
  };
  const usarLocal = () => { SY.on = true; SY.h = {}; SY.at = {}; SY.loc = {}; syGuardar(); syIniciar(); syEnviar(); render(); toast("Sincronização ligada. Enviando seus dados para a conta…"); };
  if (!temNuvem && !temLocal) { toast("Sua conta ainda não tem dados. Ligue a sincronização no aparelho onde você usa o Kairoz."); return false; }
  if (!temNuvem) { usarLocal(); return true; }
  if (!temLocal) { usarNuvem(); return true; }
  const quando = maisNovo ? new Date(maisNovo).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" }) : "antes";
  modal({ title: "Já existem dados na sua conta", html: `<p class="mut" style="margin:0">A conta tem uma rotina salva (última alteração em ${esc(quando)}). Qual você quer manter? A outra fica guardada como cópia de segurança neste aparelho.</p>`,
    dismiss: false, buttons: [{ t: "Cancelar", cls: "ghost" }, { t: "Manter a deste aparelho", cls: "ghost", fn: usarLocal }, { t: "Usar a da conta", fn: usarNuvem }] });
  return true;
}
function syDesligar(){ SY.on = false; syGuardar(); syParar(); render(); toast("Sincronização desligada neste aparelho"); }
function renderSync(){
  const u = C.ok && C.user;
  $("#sy-conta").textContent = u ? "Conta: " + C.user.email : "Você ainda não entrou na conta do Kairoz.";
  $("#sy-entrar").hidden = !!u;
  $("#sy-on").disabled = !u; $("#sy-on").checked = !!SY.on && !!u;
  const pend = Object.keys(SY.loc || {}).length;
  $("#sy-status").textContent = !SY.on ? "Desligada. Seus dados ficam só neste aparelho." : syStatus || (pend ? "Enviando alterações…" : syUlt ? "Tudo sincronizado · " + new Date(syUlt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) : "Conectando…");
}
$("#sy-on").onchange = async e => { if (e.target.checked) { const ok = await syLigar(); if (!ok) e.target.checked = false; } else syDesligar(); };
$("#sy-entrar").onclick = () => setView("casal");
$("#sy-inst").onclick = async () => { if (!instalarEv) return; instalarEv.prompt(); try { await instalarEv.userChoice; } catch(e) {} instalarEv = null; render(); };
$("#sy-link").onclick = async () => { const u = "https://iago197.github.io/kairoz/"; try { if (SH) await SH.share({ title: "Kairoz no computador", text: u }); else { await navigator.clipboard.writeText(u); toast("Endereço copiado"); } } catch(e) {} };
/* primeiro acesso: entrar com a conta de outro aparelho */
function onbEntrar(){
  if (!fbInit()) { toast("Sem conexão. Tente de novo."); return; }
  modal({ title: "Entrar na sua conta", html: `<p class="mut" style="margin:0 0 6px">Use a mesma conta do Kairoz do seu outro aparelho. A sincronização precisa estar ligada lá em Configurações → Conta e sincronização.</p>
    <label>E-mail<input type="email" id="oe-email" autocomplete="email"></label><label>Senha<input type="password" id="oe-senha" autocomplete="current-password"></label><div class="err" id="oe-err"></div>`,
    buttons: [{ t: "Cancelar", cls: "ghost" }, { t: "Entrar", fn: () => {
      const em = $("#oe-email").value.trim(), se = $("#oe-senha").value;
      $("#oe-err").textContent = "Entrando…";
      fa.signInWithEmailAndPassword(em, se).then(async () => {
        const close = mClose; for (let i = 0; i < 30 && !C.user; i++) await new Promise(r => setTimeout(r, 100));
        if (close) close();
        const ok = await syLigar();
        if (!ok) showOnb("home");
      }).catch(e => { $("#oe-err").textContent = authErr(e); });
      return false;
    } }] });
}


/* ---------- editor da semana em grade (computador) ---------- */
const ORD = [1,2,3,4,5,6,0], DNc = i => DN[i][0].toUpperCase() + DN[i].slice(1);
const gradeOk = () => innerWidth >= 900;
function renderRotinaExtras(){
  const mods = S.config.modelos || [];
  $("#e-alvo").innerHTML = `<option value="">Rotina padrão</option>` + mods.map(m => `<option value="${esc(m.id)}"${m.id === eAlvo ? " selected" : ""}>Modelo: ${esc(m.nome)}</option>`).join("");
  $("#e-alvo").value = eAlvo;
  const modo = gradeOk() ? (eModo || "grade") : "lista";
  $("#e-modos").hidden = !gradeOk();
  document.querySelectorAll("#e-modos [data-em]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.em === modo)));
  $("#elist").hidden = modo === "grade"; $("#egrid").hidden = modo !== "grade";
  $("#e-dia-lbl").firstChild.textContent = modo === "grade" ? "Dia (para copiar ou adicionar)" : "Dia da semana";
  if (modo === "grade") renderGrade();
  const hoje = key(today0());
  const pers = (S.config.periodos || []).filter(p => p.ate >= hoje).sort((a,b) => a.de.localeCompare(b.de));
  $("#m-lista").innerHTML = (mods.length ? mods.map(m => {
    const n = (S.config.periodos || []).filter(p => p.mod === m.id && p.ate >= hoje).length;
    return `<div class="erow2 mrow"><div class="et"><b>${esc(m.nome)}</b><span>${m.semana.reduce((t,d)=>t+d.length,0)} atividades${n ? " · aplicado em " + n + (n === 1 ? " período" : " períodos") : ""}</span></div>
      <button class="btn ghost" data-medit="${esc(m.id)}">Editar</button><button class="btn ghost" data-maplic="${esc(m.id)}">Aplicar a um período</button><button class="btn ghost" data-mpadrao="${esc(m.id)}">Usar como padrão</button><button class="ib del" data-mdel="${esc(m.id)}" aria-label="Excluir modelo ${esc(m.nome)}">${SVGI.trash}</button></div>`;
  }).join("") : '<p class="mut" style="margin:0">Nenhum modelo ainda. Salve a rotina atual como modelo para usar em semanas diferentes (férias, provas, viagem…).</p>') +
  (pers.length ? `<h3 style="margin:16px 0 6px;font-size:15px">Períodos programados</h3>` + pers.map(p => { const m = mods.find(x => x.id === p.mod); return `<div class="nx"><span>${esc(m ? m.nome : "Modelo apagado")}: ${fmtD(p.de)} a ${fmtD(p.ate)}</span><button class="btn ghost" data-pdel="${esc(p.id)}" style="min-height:34px;padding:4px 10px">Remover</button></div>`; }).join("") : "");
}
const fmtD = k => { const d = parse(k); return pad(d.getDate()) + "/" + pad(d.getMonth() + 1); };
const toHMs = m => toHM(Math.max(0, Math.min(1439, m)));
let gPPM = 1, gIni = 360;
function renderGrade(){
  const W = ASem(); let mn = 24 * 60, mx = 0;
  W.forEach(d => d.forEach(b => { mn = Math.min(mn, toMin(b.ini)); mx = Math.max(mx, toMin(b.fim > b.ini ? b.fim : b.ini) + 15); }));
  if (mn > mx) { mn = 6 * 60; mx = 22 * 60; }
  gIni = Math.max(0, Math.floor(Math.min(mn, 6 * 60) / 60) * 60); const fim = Math.min(24 * 60, Math.ceil(Math.max(mx, 22 * 60) / 60) * 60);
  gPPM = 1.6; const H = (fim - gIni) * gPPM;
  let horas = ""; for (let m = gIni; m < fim; m += 60) horas += `<div class="gh" style="top:${(m - gIni) * gPPM}px">${pad(m / 60)}:00</div>`;
  const cols = ORD.map(wd => {
    const L = W[wd].slice().sort((a,b) => a.ini.localeCompare(b.ini)), pos = [];
    // grupos de atividades que se sobrepõem: só elas dividem a largura
    let grupo = [], fimG = -1, lanes = [];
    const fecha = () => { grupo.forEach(x => x.nL = lanes.length || 1); grupo = []; lanes = []; };
    L.forEach(b => {
      const a1 = toMin(b.ini), a2 = Math.max(toMin(b.fim), a1 + 5);
      if (a1 >= fimG) fecha();
      let li = lanes.findIndex(e => e <= a1); if (li < 0) { li = lanes.length; lanes.push(0); } lanes[li] = a2;
      const x = { b, li, a1, a2 }; grupo.push(x); pos.push(x); fimG = Math.max(fimG, a2);
    });
    fecha();
    const blocos = pos.map(({ b, li, a1, a2, nL }) => {
      const idx = W[wd].indexOf(b);
      const hh = Math.max(16, (a2 - a1) * gPPM - 2);
      return `<button class="gb${b.notif ? " on" : ""}${b.livre ? " free" : ""}${hh < 38 ? " mini" : ""}" data-gd="${wd}" data-gi="${idx}" style="top:${(a1 - gIni) * gPPM}px;height:${hh}px;left:calc(${li * 100 / nL}% + 2px);width:calc(${100 / nL}% - 4px)" title="${esc(b.titulo)} · ${esc(b.ini)}–${esc(b.fim)}">
        <b>${esc(b.titulo)}</b><span>${esc(b.ini)}${b.fim && b.fim !== b.ini ? "–" + esc(b.fim) : ""}${b.rep === "quinzenal" ? " · 2 sem" : b.rep === "mensal" ? " · mensal" : ""}</span><i class="grz" aria-hidden="true"></i></button>`;
    }).join("");
    return `<div class="gc"><div class="gch">${DNc(wd)}<small>${W[wd].length}</small></div><div class="gcol" data-gcol="${wd}" style="height:${H}px">${blocos}</div></div>`;
  }).join("");
  $("#egrid").innerHTML = `<p class="note" style="margin-top:0">Arraste para mudar o horário ou o dia. Puxe a borda de baixo para mudar a duração. Segure <b>Ctrl</b> ao soltar para copiar. Clique para editar; clique num espaço vazio para criar.</p>
    <div class="gwrap"><div class="ghs" style="height:${H}px">${horas}</div><div class="gcols">${cols}</div></div>`;
}
let gDrag = null;
$("#egrid").addEventListener("pointerdown", e => {
  const bl = e.target.closest(".gb"); if (!bl || e.button !== 0) return;
  const r = bl.getBoundingClientRect();
  gDrag = { el: bl, wd: +bl.dataset.gd, i: +bl.dataset.gi, x0: e.clientX, y0: e.clientY, resize: e.target.classList.contains("grz") || e.clientY > r.bottom - 8, moved: false, top0: parseFloat(bl.style.top), h0: parseFloat(bl.style.height) };
  bl.setPointerCapture(e.pointerId); e.preventDefault();
});
$("#egrid").addEventListener("pointermove", e => {
  const g = gDrag; if (!g) return;
  const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
  if (!g.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
  g.moved = true; g.el.classList.add("drag");
  const dm = Math.round(dy / gPPM / 5) * 5;
  if (g.resize) { g.el.style.height = Math.max(16, g.h0 + dm * gPPM) + "px"; g.dm = dm; return; }
  g.el.style.transform = `translate(${dx}px, ${dm * gPPM}px)`; g.dm = dm;
  const col = [...document.querySelectorAll("#egrid .gcol")].find(c => { const rc = c.getBoundingClientRect(); return e.clientX >= rc.left && e.clientX <= rc.right; });
  g.to = col ? +col.dataset.gcol : g.wd;
  document.querySelectorAll("#egrid .gcol").forEach(c => c.classList.toggle("alvo", +c.dataset.gcol === g.to && g.to !== g.wd));
});
function gSoltar(e, cancel){
  const g = gDrag; gDrag = null; if (!g) return;
  document.querySelectorAll("#egrid .gcol.alvo").forEach(c => c.classList.remove("alvo"));
  if (cancel) { render(); return; }
  const W = ASem(), b = W[g.wd][g.i]; if (!b) return;
  if (!g.moved) { eDay = g.wd; editarAtividade(g.i); return; }
  const dm = g.dm || 0, a1 = toMin(b.ini), a2 = toMin(b.fim > b.ini ? b.fim : b.ini);
  if (g.resize) {
    const nf = toHMs(Math.max(a1 + 5, a2 + dm));
    withUndo(`Duração de “${b.titulo}” ajustada`, () => { b.fim = nf; });
  } else {
    const ni = Math.max(0, Math.min(1439 - (a2 - a1), a1 + dm)), to = g.to === undefined ? g.wd : g.to;
    const novo = { ...clone(b), ini: toHMs(ni), fim: toHMs(ni + (a2 - a1)) };
    const copiar = e.ctrlKey || e.metaKey || e.altKey;
    withUndo(copiar ? `“${b.titulo}” copiada para ${DN[to]}` : to !== g.wd ? `“${b.titulo}” movida para ${DN[to]}` : `“${b.titulo}” agora às ${novo.ini}`, () => {
      if (copiar) { novo.id = uid(); W[to].push(novo); }
      else if (to !== g.wd) { W[g.wd].splice(g.i, 1); W[to].push(novo); }
      else Object.assign(b, { ini: novo.ini, fim: novo.fim });
      W[to].sort((p,q) => p.ini.localeCompare(q.ini));
    });
  }
  cfgChanged();
}
$("#egrid").addEventListener("pointerup", e => gSoltar(e, false));
$("#egrid").addEventListener("pointercancel", e => gSoltar(e, true));
$("#egrid").addEventListener("click", e => {
  if (e.target.closest(".gb")) return;
  const col = e.target.closest(".gcol"); if (!col) return;
  const r = col.getBoundingClientRect(), m = Math.round(((e.clientY - r.top) / gPPM + gIni) / 15) * 15;
  eDay = +col.dataset.gcol;
  abrirAtividade({ lista: ASem()[eDay], idx: -1, wd: eDay, quando: alvoNome() + " · " + DN[eDay], onSave: () => cfgChanged() }, { ini: toHMs(m), fim: toHMs(m + 30), titulo: "", notif: true });
});
$("#egrid").addEventListener("keydown", e => { const bl = e.target.closest(".gb"); if (bl && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); eDay = +bl.dataset.gd; editarAtividade(+bl.dataset.gi); } });
$("#e-modos").addEventListener("click", e => { const b = e.target.closest("[data-em]"); if (b) { eModo = b.dataset.em; render(); } });
$("#e-alvo").onchange = e => { eAlvo = e.target.value; render(); };
addEventListener("resize", () => { clearTimeout(window._gr); window._gr = setTimeout(() => { if (view === "ajustes" && sub === "rotina") render(); }, 200); });
/* modelos de semana */
$("#m-novo").onclick = () => {
  modal({ title: "Salvar como modelo", html: `<p class="mut" style="margin:0 0 6px">Guarda uma cópia da semana que está aberta no editor. Depois você edita o modelo e aplica em um período (férias, provas, viagem) sem mexer na rotina padrão.</p><label>Nome do modelo<input id="mn-nome" maxlength="40" placeholder="ex.: Semana de férias"></label><div class="err" id="mn-err"></div>`,
    buttons: [{ t: "Cancelar", cls: "ghost" }, { t: "Salvar modelo", fn: () => {
      const n = $("#mn-nome").value.trim(); if (!n) { $("#mn-err").textContent = "Dê um nome ao modelo."; return false; }
      const m = { id: uid(), nome: n, semana: ASem().map(d => d.map(b => ({ ...clone(b), id: uid() }))) };
      S.config.modelos = S.config.modelos || []; S.config.modelos.push(m); eAlvo = m.id; persist(); render(); toast("Modelo salvo. Agora você está editando o modelo");
    } }], onopen: () => setTimeout(() => $("#mn-nome").focus(), 50) });
};
$("#m-lista").addEventListener("click", e => {
  const mods = S.config.modelos || [], get = id => mods.find(x => x.id === id);
  const ed = e.target.closest("[data-medit]"); if (ed) { eAlvo = ed.dataset.medit; render(); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  const ap = e.target.closest("[data-maplic]");
  if (ap) {
    const m = get(ap.dataset.maplic), hj = key(today0());
    modal({ title: "Aplicar “" + m.nome + "”", html: `<p class="mut" style="margin:0 0 6px">Nesses dias o Kairoz usa o modelo no lugar da rotina padrão, com os avisos e a porcentagem do dia. Dias que você editou à mão continuam como estão.</p>
      <div class="form"><label>De<input type="date" id="pa-de" value="${hj}"></label><label>Até<input type="date" id="pa-ate" value="${key(addDays(today0(), 6))}"></label></div><div class="err" id="pa-err"></div>`,
      buttons: [{ t: "Cancelar", cls: "ghost" }, { t: "Aplicar", fn: () => {
        const de = $("#pa-de").value, ate = $("#pa-ate").value;
        if (!de || !ate || ate < de) { $("#pa-err").textContent = "Escolha as datas: o fim precisa ser depois do início."; return false; }
        const cf = (S.config.periodos || []).find(p => p.de <= ate && p.ate >= de);
        if (cf) { $("#pa-err").textContent = `Esse período encosta em outro já programado (${fmtD(cf.de)} a ${fmtD(cf.ate)}). Remova o outro antes.`; return false; }
        withUndo(`“${m.nome}” aplicado de ${fmtD(de)} a ${fmtD(ate)}`, () => { S.config.periodos = S.config.periodos || []; S.config.periodos.push({ id: uid(), mod: m.id, de, ate }); });
        cfgChanged();
      } }] });
    return;
  }
  const pd = e.target.closest("[data-mpadrao]");
  if (pd) { const m = get(pd.dataset.mpadrao); confirmar("Usar como rotina padrão?", `A rotina padrão de todas as semanas passa a ser igual ao modelo “${m.nome}”. Dá para desfazer logo depois.`, "Usar como padrão", () => { withUndo("Rotina padrão trocada", () => { S.config.semana = m.semana.map(d => d.map(b => ({ ...clone(b), id: uid() }))); }); eAlvo = ""; cfgChanged(); }); return; }
  const dl = e.target.closest("[data-mdel]");
  if (dl) { const m = get(dl.dataset.mdel); confirmar("Excluir modelo?", `“${m.nome}” e os períodos em que ele está aplicado deixam de existir. Esses dias voltam para a rotina padrão.`, "Excluir", () => { withUndo("Modelo excluído", () => { S.config.modelos = mods.filter(x => x !== m); S.config.periodos = (S.config.periodos || []).filter(p => p.mod !== m.id); }); if (eAlvo === m.id) eAlvo = ""; cfgChanged(); }, true); return; }
  const pr = e.target.closest("[data-pdel]");
  if (pr) { withUndo("Período removido", () => { S.config.periodos = (S.config.periodos || []).filter(p => p.id !== pr.dataset.pdel); }); cfgChanged(); }
});

}
