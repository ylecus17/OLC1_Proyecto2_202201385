/* SimpliCode Parser - Natalia */

%{
  const { errores, agregarError } = require('../Utilidades/Salida.js');
  const Error = require('../Utilidades/Error.js');
  const TipoError = require('../Utilidades/TipoError.js');
  const  Tipo  = require('../Utilidades/Tipo.js');
  const { Imprimir } = require('../Clases/instrucciones/Imprimir.js');

  const { Primitivo } = require('../Clases/expresiones/Primitivo.js');
  const { AccesoID } = require('../Clases/expresiones/AccesoID.js');
  const { Aritmetico } = require('../Clases/expresiones/Aritmetico.js');
  const { DeclaracionID } = require('../Clases/instrucciones/DeclaracionID.js');
  const { Reasignacion } = require('../Clases/instrucciones/Reasignacion.js');
  const { Relacional } = require('../Clases/expresiones/Relacional.js');
  const { Logico } = require('../Clases/expresiones/Logico.js');
const { Ternario } = require('../Clases/expresiones/Ternario.js');
const {Casteo} =require('../Clases/expresiones/Casteo.js');
const { IncrementoDecremento } = require('../Clases/instrucciones/IncrementoDecremento.js');
const { DeclaracionVector } = require('../Clases/instrucciones/DeclaracionVector.js');
 const { ReasignacionVector } = require('../Clases/instrucciones/ReasignacionVector.js');
 const { AccesoVector } = require('../Clases/expresiones/AccesoVector.js');
const { Si } = require('../Clases/sentencias/Si.js');
const { Mientras } = require('../Clases/sentencias/Mientras.js');
const { Para } = require('../Clases/sentencias/Para.js');
const { Hacer } = require('../Clases/sentencias/Hacer.js');


%}

%lex
%%

\s+                        /* skip whitespace */
\n                         /* skip newline */
\/\/[^\n]*                 /* skip single-line comment */
\/\*[^]*?\*\/              /* skip multi-line comment */
"si"                        return 'TK_si';
"o si"                   return 'TK_oSi';
"de lo contrario"     return 'TK_deLoContrario';
"mientras"                  return 'TK_mientras';
"hacer"                     return 'TK_hacer';
"para"                      return 'TK_para';
"hasta que"              return 'TK_hastaQue';

"entero"                  return 'TK_entero';
"decimal"                 return 'TK_decimal';
"booleano"                return 'TK_booleano';
"caracter"                return 'TK_caracter';
"cadena"                  return 'TK_cadena';
"con"                     return 'TK_con';
"valor"                   return 'TK_valor';
"verdadero"               return 'TK_true';
"falso"                   return 'TK_false';
"imprimir"                return 'TK_imprimir';
"vector" return 'TK_vector';
\"([^\"\\]|\\.)*\" {
  // Quita las comillas externas
  yytext = yytext.slice(1, -1);
  // Reemplaza secuencias de escape
  yytext = yytext
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
  return 'TK_string';
}

\'([^\'\\]|\\.)\' {
  yytext = yytext.slice(1, -1);
  yytext = yytext
    .replace(/\\n/g, '\n')
    .replace(/\\t/g, '\t')
    .replace(/\\'/g, "'")
    .replace(/\\"/g, '"')
    .replace(/\\\\/g, '\\');
  return 'TK_char';
}

[0-9]+\.[0-9]+            return 'TK_double';
[0-9]+                    return 'TK_int';
[a-zA-Z_][a-zA-Z0-9_]*    return 'TK_id';
"++" return 'TK_incremento';
"--" return 'TK_decremento';

","                       return 'TK_coma';
"+"                       return 'TK_mas';
"-"                       return 'TK_menos';
"*"                       return 'TK_multiplicacion';
"/"                       return 'TK_division';
"=="                      return 'TK_igual';
"="                       return 'TK_asignacion';
"("                       return 'TK_parAbre';
")"                       return 'TK_parCierra';
";"                       return 'TK_puntoComa';
"%"                       return 'TK_modulo';
"^"                       return 'TK_potencia';
"?"   return 'TK_interrogacion';
":"   return 'TK_dosPuntos';
"||"  return 'TK_or';
"&&"  return 'TK_and';
"!"   return 'TK_not';

"!="                      return 'TK_diferente';
"<="                      return 'TK_menorIgual';
">="                      return 'TK_mayorIgual';
"<"                       return 'TK_menor';
">"                       return 'TK_mayor';
"["                       return 'TK_corcheteAbre';
"]"                       return 'TK_corcheteCierra';
"{" return 'TK_llaveAbre';
"}" return 'TK_llaveCierra';


.                         agregarError(new Error(yylloc.first_line, yylloc.first_column, TipoError.LEXICO, `Caracter no reconocido «${yytext}»`));
<<EOF>>                   return 'EOF';
/lex

%start INICIO
%left TK_or       // menor precedencia
%left TK_and      // más fuerte que TK_or
%right TK_not     // más fuerte que TK_and
%left TK_igual TK_diferente TK_menor TK_mayor TK_menorIgual TK_mayorIgual
%left TK_mas TK_menos
%left TK_multiplicacion TK_division TK_modulo
%right TK_potencia


%%

INICIO
    : INSTRUCCIONES EOF    { return $1; }
    | EOF                  { return []; }
    ;

INSTRUCCIONES
    : INSTRUCCIONES INSTRUCCION   { $$ = $1.concat($2); }
    | INSTRUCCION                 { $$ = $1; }
    ;

INSTRUCCION
  : DECLARACION_VAR             { $$ = [$1]; }
  | REASIGNACION TK_puntoComa   { $$ = [$1]; }
  | IMPRIMIR TK_puntoComa       { $$ = [$1]; }
  | SENTENCIA_SI                { $$ = [$1]; }
  | SENTENCIA_MIENTRAS          { $$ = [$1]; }
  | SENTENCIA_PARA              { $$ = [$1]; }
  | SENTENCIA_HACER             { $$ = [$1]; }
  | TK_id TK_incremento TK_puntoComa {
      $$ = [new IncrementoDecremento(@1.first_line, @1.first_column, $1, '++')];
    }
  | TK_id TK_decremento TK_puntoComa {
      $$ = [new IncrementoDecremento(@1.first_line, @1.first_column, $1, '--')];
    }
  | error {
      agregarError(new Error(@1.first_line, @1.first_column, TipoError.SINTACTICO, `No se esperaba «${yytext}»`));
      $$ = [];
    }
  ;

DECLARACION_VAR
    : DECLARACION_SIMPLE TK_puntoComa { $$ = $1; }
    | DECLARACION_MULTIPLE TK_puntoComa { $$ = $1; }
    | DECLARACION_VECTOR TK_puntoComa { $$ = $1; }

    ;
DECLARACION_VECTOR
  : TIPO TK_corcheteAbre TK_corcheteCierra TK_id TK_asignacion TK_vector TIPO TK_corcheteAbre EXPRESION TK_corcheteCierra
    { $$ = [new DeclaracionVector(@1.first_line, @1.first_column, $4, $1, 1, $8)]; }

  | TIPO TK_corcheteAbre TK_corcheteCierra TK_corcheteAbre TK_corcheteCierra TK_id TK_asignacion TK_vector TIPO TK_corcheteAbre EXPRESION TK_corcheteCierra TK_corcheteAbre EXPRESION TK_corcheteCierra
    { $$ = [new DeclaracionVector(@1.first_line, @1.first_column, $6, $1, 2, $11, $14)]; }

  | TIPO TK_corcheteAbre TK_corcheteCierra TK_id TK_asignacion TK_corcheteAbre LISTA_EXPRESIONES TK_corcheteCierra
    { $$ = [new DeclaracionVector(@1.first_line, @1.first_column, $4, $1, 1, $7)]; }

  | TIPO TK_corcheteAbre TK_corcheteCierra TK_corcheteAbre TK_corcheteCierra TK_id TK_asignacion TK_corcheteAbre LISTA_LISTAS_EXPRESIONES TK_corcheteCierra
    { $$ = [new DeclaracionVector(@1.first_line, @1.first_column, $6, $1, 2, $9)]; }
    ;

DECLARACION_MULTIPLE
    : TIPO LISTA_IDS                   { $$ = $2.map(id => new DeclaracionID(@1.first_line, @1.first_column, id, $1, null)); }
    | TIPO LISTA_IDS TK_con TK_valor LISTA_EXPRESIONES {
        if ($2.length !== $5.length)
          agregarError(new Error(@1.first_line, @1.first_column, TipoError.SEMANTICO, 'Número de variables y valores no coincide.'));
        $$ = $2.map((id, i) => new DeclaracionID(@1.first_line, @1.first_column, id, $1, $5[i]));
      }
    | TIPO LISTA_IDS TK_asignacion LISTA_EXPRESIONES {
        if ($2.length !== $4.length)
          agregarError(new Error(@1.first_line, @1.first_column, TipoError.SEMANTICO, 'Número de variables y valores no coincide.'));
        $$ = $2.map((id, i) => new DeclaracionID(@1.first_line, @1.first_column, id, $1, $4[i]));
      }
    ;
DECLARACION_SIMPLE
    : TIPO TK_id                      { $$ = [new DeclaracionID(@1.first_line, @1.first_column, $2, $1, null)]; }
    | TIPO TK_id TK_con TK_valor EXPRESION { $$ = [new DeclaracionID(@1.first_line, @1.first_column, $2, $1, $5)]; }
    | TIPO TK_id TK_asignacion EXPRESION   { $$ = [new DeclaracionID(@1.first_line, @1.first_column, $2, $1, $4)]; }
    ;
LISTA_IDS
    : TK_id                   { $$ = [$1]; }
    | LISTA_IDS TK_coma TK_id { $$ = $1.concat([$3]); }
    ;
SENTENCIA_SI
  : TK_si TK_parAbre EXPRESION TK_parCierra TK_llaveAbre INSTRUCCIONES TK_llaveCierra LISTA_O_SI_DE_LO_CONTRARIO
    {
      console.log("🎯 Nodo SI generado en línea", @1.first_line);
      $$ = new Si(@1.first_line, @1.first_column, $3, $6, $8.bloqueOSi, $8.instruccionesElse);
    }
  ;

LISTA_O_SI_DE_LO_CONTRARIO
  : TK_oSi TK_parAbre EXPRESION TK_parCierra TK_llaveAbre INSTRUCCIONES TK_llaveCierra LISTA_O_SI_DE_LO_CONTRARIO
      { $$ = { bloqueOSi: { condicion: $3, instrucciones: $6 }, instruccionesElse: $8?.instruccionesElse || null }; }

  | TK_deLoContrario TK_llaveAbre INSTRUCCIONES TK_llaveCierra
      { $$ = { bloqueOSi: null, instruccionesElse: $3 }; }

  | /* vacío */
      { $$ = { bloqueOSi: null, instruccionesElse: null }; }
  ;
  SENTENCIA_MIENTRAS
  : TK_mientras TK_parAbre EXPRESION TK_parCierra TK_llaveAbre INSTRUCCIONES TK_llaveCierra
    { $$ = new Mientras(@1.first_line, @1.first_column, $3, $6); }
  ;
SENTENCIA_PARA
  : TK_para TK_parAbre DECLARACION_VAR EXPRESION TK_puntoComa ACTUALIZACION TK_parCierra TK_llaveAbre INSTRUCCIONES TK_llaveCierra
    { $$ = new Para(@1.first_line, @1.first_column, $3, $4, $6, $9); }

  | TK_para TK_parAbre REASIGNACION TK_puntoComa EXPRESION TK_puntoComa ACTUALIZACION TK_parCierra TK_llaveAbre INSTRUCCIONES TK_llaveCierra
    { $$ = new Para(@1.first_line, @1.first_column, [$3], $5, $7, $10); }
;
ACTUALIZACION
  : REASIGNACION
    { $$ = $1; }
  | TK_id TK_incremento
    { $$ = new IncrementoDecremento(@1.first_line, @1.first_column, $1, '++'); }
  | TK_id TK_decremento
    { $$ = new IncrementoDecremento(@1.first_line, @1.first_column, $1, '--'); }
  ;


LISTA_EXPRESIONES
    : EXPRESION                       { $$ = [$1]; }
    | LISTA_EXPRESIONES TK_coma EXPRESION { $$ = $1.concat([$3]); }
    ;

REASIGNACION
    : TK_id TK_asignacion EXPRESION { $$ = new Reasignacion(@1.first_line, @1.first_column, $1, $3); }
    | ACCESO_VECTOR TK_asignacion EXPRESION { $$ = new ReasignacionVector(@1.first_line, @1.first_column, $1, $3); }

    ;

EXPRESION
    : TK_parAbre TIPO TK_parCierra EXPRESION { $$ = new Casteo(@1.first_line, @1.first_column, $2, $4); }
    | EXPRESION TK_mas EXPRESION            { $$ = new Aritmetico(@1.first_line, @1.first_column, $1, $2, $3); }
    

    | EXPRESION TK_menos EXPRESION          { $$ = new Aritmetico(@1.first_line, @1.first_column, $1, $2, $3); }
    | EXPRESION TK_multiplicacion EXPRESION { $$ = new Aritmetico(@1.first_line, @1.first_column, $1, $2, $3); }
    | EXPRESION TK_division EXPRESION       { $$ = new Aritmetico(@1.first_line, @1.first_column, $1, $2, $3); }
    | EXPRESION TK_potencia EXPRESION { $$ = new Aritmetico(@1.first_line, @1.first_column, $1, $2, $3); }
    | EXPRESION TK_modulo EXPRESION   { $$ = new Aritmetico(@1.first_line, @1.first_column, $1, $2, $3); }

| EXPRESION TK_igual EXPRESION         { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_diferente EXPRESION     { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_menor EXPRESION         { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_menorIgual EXPRESION    { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_mayor EXPRESION         { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_mayorIgual EXPRESION    { $$ = new Relacional(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_or EXPRESION           { $$ = new Logico(@1.first_line, @1.first_column, $1, $2, $3); }
| EXPRESION TK_and EXPRESION          { $$ = new Logico(@1.first_line, @1.first_column, $1, $2, $3); }
| TK_not EXPRESION                    { $$ = new Logico(@1.first_line, @1.first_column, null, $1, $2); }
| EXPRESION TK_interrogacion EXPRESION TK_dosPuntos EXPRESION
                                     { $$ = new Ternario(@1.first_line, @1.first_column, $1, $3, $5); }


    | TK_parAbre EXPRESION TK_parCierra     { $$ = $2; }
    | TK_id      { $$ = new AccesoID(@1.first_line, @1.first_column, $1); }
    | TK_int     { $$ = new Primitivo(@1.first_line, @1.first_column, Number($1), Tipo.ENTERO); }
    | TK_double  { $$ = new Primitivo(@1.first_line, @1.first_column, parseFloat($1), Tipo.DECIMAL); }
    | TK_string  { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.CADENA); }
    | TK_char    { $$ = new Primitivo(@1.first_line, @1.first_column, $1, Tipo.CARACTER); }
    | TK_true    { $$ = new Primitivo(@1.first_line, @1.first_column, true, Tipo.BOOLEANO); }
    | TK_false   { $$ = new Primitivo(@1.first_line, @1.first_column, false, Tipo.BOOLEANO); }
    | ACCESO_VECTOR { $$ = $1; }

    ;
    IMPRIMIR
    : TK_imprimir EXPRESION { $$ = new Imprimir(@1.first_line, @1.first_column, $2); }
    ;
ACCESO_VECTOR
  : TK_id TK_corcheteAbre EXPRESION TK_corcheteCierra
    { $$ = new AccesoVector(@1.first_line, @1.first_column, $1, [$3]); }

  | TK_id TK_corcheteAbre EXPRESION TK_corcheteCierra TK_corcheteAbre EXPRESION TK_corcheteCierra
    { $$ = new AccesoVector(@1.first_line, @1.first_column, $1, [$3, $6]); }
    ;
LISTA_LISTAS_EXPRESIONES
  : TK_corcheteAbre LISTA_EXPRESIONES TK_corcheteCierra
    { $$ = [ $2 ]; }

  | LISTA_LISTAS_EXPRESIONES TK_coma TK_corcheteAbre LISTA_EXPRESIONES TK_corcheteCierra
    { $$ = $1.concat([ $4 ]); }
;
TIPO
    : TK_entero   { $$ = Tipo.ENTERO; }
    | TK_decimal  { $$ = Tipo.DECIMAL; }
    | TK_booleano { $$ = Tipo.BOOLEANO; }
    | TK_caracter { $$ = Tipo.CARACTER; }
    | TK_cadena   { $$ = Tipo.CADENA; }
    ;