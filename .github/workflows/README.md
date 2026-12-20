# on:

l'evento che lo fa partire (es. push su main).

# jobs:

blocchi di lavoro, ognuno gira su una VM separata (runs-on: ubuntu-latest).

# steps:

i passi dentro un job. Ognuno è un comando (run:) oppure un'action già pronta (uses:).

# permissions:

cosa può fare il token automatico del workflow. Per Pages servono pages: write e id-token: write.

# needs:

fa aspettare un job finché un altro non ha finito.
