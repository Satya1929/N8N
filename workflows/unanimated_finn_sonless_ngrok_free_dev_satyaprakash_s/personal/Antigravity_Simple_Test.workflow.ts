import { workflow, node, links } from '@n8n-as-code/transformer';

// <workflow-map>
// Workflow : Antigravity_Simple_Test
// Nodes   : 2  |  Connections: 1
//
// NODE INDEX
// ──────────────────────────────────────────────────────────────────
// Property name                    Node type (short)         Flags
// Trigger                            manualTrigger              
// Code                               code                       
//
// ROUTING MAP
// ──────────────────────────────────────────────────────────────────
// Trigger
//    → Code
// </workflow-map>

// =====================================================================
// METADATA DU WORKFLOW
// =====================================================================

@workflow({
    id: "mSGgeWQ0kcCnSkks",
    name: "Antigravity_Simple_Test",
    active: false,
    settings: { executionOrder: "v1", saveDataErrorExecution: "all", saveDataSuccessExecution: "all", saveManualExecutions: true, saveExecutionProgress: true, callerPolicy: "workflowsFromSameOwner", availableInMCP: false }
})
export class AntigravitySimpleTestWorkflow {

    // =====================================================================
// CONFIGURATION DES NOEUDS
// =====================================================================

    @node({
        id: "node-1",
        name: "Trigger",
        type: "n8n-nodes-base.manualTrigger",
        version: 1,
        position: [200, 300]
    })
    Trigger = {};

    @node({
        id: "node-2",
        name: "Code",
        type: "n8n-nodes-base.code",
        version: 2,
        position: [400, 300]
    })
    Code = {
        jsCode: "return { hello: \"world\" };"
    };


    // =====================================================================
// ROUTAGE ET CONNEXIONS
// =====================================================================

    @links()
    defineRouting() {
        this.Trigger.out(0).to(this.Code.in(0));
    }
}